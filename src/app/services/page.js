export const metadata = {
  title: 'Our Services | Caring Hands Caregiver',
  description: 'Explore our range of in-home care services including companion care, personal care, and specialized support for seniors and individuals with illness.',
}

const services = [
  {
    title: 'Companion Care',
    desc: 'Genuine friendship, conversation, meal preparation, light housekeeping, grocery runs, and errands — helping your loved one stay engaged and connected.',
  },
  {
    title: 'Personal Care',
    desc: 'Bathing, grooming, dressing, and mobility assistance, delivered with patience, respect, and dignity.',
  },
  {
    title: 'Specialized Care',
    desc: 'Experienced support for Alzheimer\'s, Parkinson\'s, dementia, and other conditions requiring specialized attention.',
  },
  {
    title: 'Post-Surgery & Recovery Care',
    desc: 'Short-term or extended support helping your loved one recover safely and comfortably after a hospital stay or procedure.',
  },
  {
    title: 'Respite Care',
    desc: 'Temporary relief for family caregivers, giving you time to rest while your loved one continues to receive attentive care.',
  },
  {
    title: '24/7 & Live-In Care',
    desc: 'Around-the-clock support for families who need continuous care and peace of mind, day and night.',
  },
]

export default function Services() {
  return (
    <div>
      <section className="relative text-white py-20 px-6 text-center overflow-hidden">
        <div
         className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1773227055624-07b515ba87c5?w=1600&auto=format&fit=crop&q=80')" }}
       ></div>
       <div className="absolute inset-0 bg-[var(--accent)]/85"></div>
       <div className="relative z-10">
         <h1 className="font-heading text-4xl font-bold mb-4">Our Services</h1>
         <p className="text-blue-100 max-w-2xl mx-auto">
            Every service is tailored to your loved one's unique needs, delivered right at home
           by caregivers you can trust.
         </p>
       </div>
      </section>
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => (
            <div key={service.title} className="border rounded-2xl p-8 hover:shadow-md transition">
              <h3 className="font-heading text-xl font-bold mb-3 text-gray-900">{service.title}</h3>
              <p className="text-gray-600">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[var(--accent-light)] py-16 px-6 text-center">
        <h2 className="font-heading text-2xl font-bold text-gray-900 mb-4">Not Sure What You Need?</h2>
        <p className="text-gray-600 mb-6 max-w-xl mx-auto">
          Every family's situation is different. Call us for a free, no-obligation consultation
          and we'll help you find the right care plan.
        </p>
        {/* Phone Numbers */}
        <div className="flex flex-col leading-tight">

          <span className="text-xs text-gray-500 mb-0.5">
            Call us
          </span>

          <a
            href="tel:5714713222"
            className="text-sm font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)] transition"
          >
            (571) 471-3222
          </a>
          <a
            href="tel:7033951701"
            className="text-sm font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)] transition"
          >
            (703) 395-1701
          </a>

        </div>
      </section>
    </div>
  )
}
