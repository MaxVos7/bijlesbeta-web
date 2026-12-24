import { createServer, type AddressInfo, type Server, type Socket } from 'node:net'

export type Mail = {
  to: string[]
  subject: string
  text: string
  attachments: { filename: string, content: Buffer }[]
}

/**
 * An SMTP server on localhost that keeps what it is sent and delivers nothing.
 *
 * Just enough of the protocol for nodemailer: no TLS and no login offered.
 */
export class FakeMailbox {
  mails: Mail[] = []
  /** Turns every message down, as a mail server with a problem would. */
  refusing = false
  private sockets = new Set<Socket>()

  private constructor(private server: Server, readonly port: number) {}

  static async start(): Promise<FakeMailbox> {
    const server = createServer()
    await new Promise<void>(resolve => server.listen(0, '127.0.0.1', resolve))
    const mailbox = new FakeMailbox(server, (server.address() as AddressInfo).port)
    server.on('connection', socket => mailbox.talk(socket))
    return mailbox
  }

  private talk(socket: Socket) {
    this.sockets.add(socket)
    socket.on('close', () => this.sockets.delete(socket))
    socket.on('error', () => socket.destroy())

    const say = (line: string) => socket.write(`${line}\r\n`)
    // latin1 keeps every byte one character, so nothing is lost in between.
    let buffer = ''
    let receiving = false
    let to: string[] = []

    say('220 fake mailbox')

    socket.on('data', (chunk) => {
      buffer += chunk.toString('latin1')

      for (;;) {
        if (receiving) {
          const end = buffer.indexOf('\r\n.\r\n')
          if (end === -1) return
          this.mails.push({ to, ...parseMail(buffer.slice(0, end).replace(/\r\n\.\./g, '\r\n.')) })
          buffer = buffer.slice(end + 5)
          receiving = false
          to = []
          say('250 kept')
          continue
        }

        const end = buffer.indexOf('\r\n')
        if (end === -1) return
        const line = buffer.slice(0, end)
        buffer = buffer.slice(end + 2)
        const command = line.toUpperCase()

        if (command.startsWith('MAIL') && this.refusing) say('550 not today')
        else if (command.startsWith('RCPT')) {
          to.push(/<([^>]*)>/.exec(line)?.[1] ?? '')
          say('250 ok')
        }
        else if (command === 'DATA') {
          receiving = true
          say('354 go ahead')
        }
        else if (command === 'QUIT') {
          say('221 bye')
          socket.end()
        }
        else say('250 ok')
      }
    })
  }

  reset() {
    this.mails = []
    this.refusing = false
  }

  async stop() {
    for (const socket of this.sockets) socket.destroy()
    await new Promise(resolve => this.server.close(resolve))
  }
}

/** A MIME message split into the parts the tests look at. */
function parseMail(raw: string): Omit<Mail, 'to'> {
  const mail = { subject: '', text: '', attachments: [] as Mail['attachments'] }

  const walk = (part: string, outermost: boolean) => {
    const gap = part.indexOf('\r\n\r\n')
    // Folded header lines are joined back together first.
    const head = part.slice(0, gap).replace(/\r\n[ \t]+/g, ' ')
    const content = part.slice(gap + 4)
    const header = (name: string) => new RegExp(`^${name}: *(.*)$`, 'im').exec(head)?.[1] ?? ''

    if (outermost) mail.subject = decodeWords(header('Subject'))

    const boundary = /boundary="?([^";]+)"?/i.exec(header('Content-Type'))?.[1]
    if (boundary) {
      for (const child of content.split(`--${boundary}`).slice(1, -1)) walk(child.replace(/^\r\n/, ''), false)
      return
    }

    const bytes = decode(content, header('Content-Transfer-Encoding'))
    const filename = /filename="?([^";]+)"?/i.exec(header('Content-Disposition'))?.[1]
    if (filename) mail.attachments.push({ filename, content: bytes })
    else mail.text = bytes.toString('utf8').replace(/\r\n/g, '\n')
  }

  walk(raw, true)
  return mail
}

function decode(content: string, encoding: string): Buffer {
  if (/base64/i.test(encoding)) return Buffer.from(content, 'base64')
  if (/quoted-printable/i.test(encoding)) return quotedPrintable(content)
  return Buffer.from(content, 'latin1')
}

function quotedPrintable(content: string): Buffer {
  return Buffer.from(
    content
      .replace(/=\r\n/g, '')
      .replace(/=([0-9A-F]{2})/gi, (_, hex) => String.fromCharCode(Number.parseInt(hex, 16))),
    'latin1',
  )
}

/** `=?UTF-8?Q?…?=` in a header, back to text. */
function decodeWords(value: string): string {
  return value
    .replace(/\?= =\?/g, '?==?')
    .replace(/=\?utf-8\?([QB])\?(.*?)\?=/gi, (_, kind, text) =>
      (kind.toUpperCase() === 'B'
        ? Buffer.from(text, 'base64')
        : quotedPrintable(text.replace(/_/g, ' '))
      ).toString('utf8'))
}
