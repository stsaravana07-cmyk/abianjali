import { InvitationExperience } from '@/components/wedding/invitation-experience'

import { existsSync } from 'node:fs'
import { join } from 'node:path'

export default function Page() {
  const filename = ['invitation.mp3', 'invitation.wav', 'invitation.m4a'].find(name =>
    existsSync(join(process.cwd(), 'public', 'audio', name)),
  )
  return <InvitationExperience track={filename ? `/audio/${filename}` : undefined} />
}
