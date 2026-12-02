/**
 * A docent's first name. The portal hands over one `name` string, so this is
 * the part before the first space — "Friso Dorian Roest" reads as "Friso".
 */
export function tutorFirstName(name: string): string {
  return name.trim().split(/\s+/)[0] ?? name
}
