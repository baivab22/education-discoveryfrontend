import { Globe2, MapPin, Phone } from 'lucide-react'

const InfoSection = ({ college }) => {
  const address = college?.collegeAddress || {}
  const contacts = college?.collegeContacts || []
  const hasAddress = !!(
    address.country ||
    address.district ||
    address.city ||
    address.street ||
    address.postal_code
  )
  const hasContact = contacts.length > 0 || !!college?.website_url

  if (!hasAddress && !hasContact) return null

  const addressParts = [
    address.street,
    address.city,
    address.district,
    address.country,
    address.postal_code
  ].filter(Boolean)

  return (
    <section className='border border-line bg-card p-5 sm:p-7'>
      <p className='eyebrow'>Get in touch</p>
      <h2 className='mt-2 font-display text-xl font-semibold tracking-[-0.025em] text-ink sm:text-2xl'>
        Contact &amp; address
      </h2>

      <div className='mt-5 grid gap-4 md:grid-cols-2'>
        {hasContact && (
          <div className='border border-line bg-paper p-4 sm:p-5'>
            <h3 className='flex items-center gap-2 text-sm font-semibold text-ink'>
              <Phone className='h-4 w-4 text-brand' aria-hidden />
              Contact info
            </h3>
            <div className='mt-4 space-y-3 text-sm leading-6 text-muted-foreground'>
              {contacts.map((contact, index) => (
                <a
                  key={index}
                  href={`tel:${contact.contact_number}`}
                  className='flex items-center gap-2 transition-colors hover:text-brand'
                >
                  <Phone className='h-4 w-4 shrink-0 text-brand' aria-hidden />
                  <span>{contact.contact_number}</span>
                </a>
              ))}
              {college?.website_url && (
                <a
                  href={
                    /^https?:\/\//i.test(college.website_url)
                      ? college.website_url
                      : `https://${college.website_url}`
                  }
                  target='_blank'
                  rel='noopener noreferrer'
                  className='flex items-center gap-2 border-t border-line pt-3 transition-colors hover:text-brand'
                >
                  <Globe2 className='h-4 w-4 shrink-0 text-brand' aria-hidden />
                  <span className='truncate break-all'>
                    {college.website_url.replace(/^https?:\/\//i, '')}
                  </span>
                </a>
              )}
            </div>
          </div>
        )}

        {hasAddress && (
          <div className='border border-line bg-paper p-4 sm:p-5'>
            <h3 className='flex items-center gap-2 text-sm font-semibold text-ink'>
              <MapPin className='h-4 w-4 text-brand' aria-hidden />
              Location
            </h3>
            <p className='mt-4 flex items-start gap-2 text-sm leading-6 text-muted-foreground'>
              <MapPin
                className='mt-0.5 h-4 w-4 shrink-0 text-brand'
                aria-hidden
              />
              <span>
                {addressParts.length > 0
                  ? addressParts.join(', ')
                  : 'Address details not provided'}
              </span>
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

export default InfoSection
