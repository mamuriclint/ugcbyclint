import { Body, Container, Head, Heading, Html, Preview, Text, Link, Hr } from '@react-email/components'
import { profile } from '@/data/portfolio'
import type { TemplateEntry } from './registry'

interface Props {
  name?: string
  email?: string
  message?: string
}

function ContactMessage({ name = 'A portfolio visitor', email = '', message = '' }: Props) {
  return (
    <Html lang="en" dir="ltr">
      <Head />
      <Preview>New portfolio enquiry from {name}</Preview>
      <Body style={body}>
        <Container style={container}>
          <Text style={label}>{profile.name} · UGC Creator</Text>
          <Heading style={heading}>New portfolio message</Heading>
          <Text>From: {name}</Text>
          {email && <Text>Email: <Link href={`mailto:${email}`} style={link}>{email}</Link></Text>}
          <Hr />
          <Text style={messageStyle}>{message || 'No message provided.'}</Text>
          <Hr />
          <Text style={label}>Sent through ugclint.com</Text>
        </Container>
      </Body>
    </Html>
  )
}

const body = { backgroundColor: '#ffffff', color: '#292929', fontFamily: 'Arial, sans-serif' }
const container = { padding: '32px 24px', maxWidth: '560px' }
const heading = { fontFamily: 'Georgia, serif', fontSize: '28px', fontWeight: '400' }
const label = { color: '#777777', fontSize: '13px' }
const link = { color: '#292929' }
const messageStyle = { whiteSpace: 'pre-wrap' as const, lineHeight: '1.7' }

export const template = {
  component: ContactMessage,
  subject: `New contact message — ${profile.name}'s UGC portfolio`,
  displayName: 'Portfolio contact message',
  to: profile.email,
  previewData: { name: 'Sample Brand', email: 'hello@example.com', message: 'We would love to discuss a UGC campaign with you.' },
} satisfies TemplateEntry