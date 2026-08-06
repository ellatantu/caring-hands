export const metadata = {
  title: 'About Us | Caring Hands Caregiver',
  description: 'Learn about Caring Hands Caregiver, a trusted in-home care agency serving Springfield, VA and surrounding areas.',
}

export default function About() {
  return (
    <div>
      <section className="bg-[var(--accent)] text-white py-20 px-6 text-center">
        <h1 className="font-heading text-4xl font-bold mb-4">About Caring Hands Caregiver</h1>
        <p className="text-blue-100 max-w-2xl mx-auto">
          Delivering compassionate, personalized home care to families across Springfield, VA.
        </p>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
          <img
            src="https://images.unsplash.com/photo-1641135309090-635897be4dd3?w=800&auto=format&fit=crop&q=80"
            alt="Caregiver holding hands with client"
            className="rounded-2xl shadow-md w-full h-80 object-cover"
          />
          <div>
            <h2 className="font-heading text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed">
              At Caring Hands Caregiver, our mission is to deliver the highest quality home care
              services to individuals and families. We are committed to offering compassionate,
              personalized care at the most affordable rates possible, ensuring that every family
              has access to the support they need.
            </p>
          </div>
        </div>

        <div className="max-w-3xl mx-auto">
          <h2 className="font-heading text-2xl font-bold text-gray-900 mb-4">Why Families Choose Us</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
            <div className="bg-[var(--accent-light)] rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Personalized Care Plans</h3>
              <p className="text-gray-600 text-sm">Every plan is built around your loved one's actual needs, not a generic package.</p>
            </div>
            <div className="bg-[var(--accent-light)] rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Vetted, Trusted Caregivers</h3>
              <p className="text-gray-600 text-sm">Every caregiver is carefully screened, so you can feel confident welcoming them into your home.</p>
            </div>
            <div className="bg-[var(--accent-light)] rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Flexible Scheduling</h3>
              <p className="text-gray-600 text-sm">From a few hours a week to full-time live-in care, we adapt to your family's needs.</p>
            </div>
            <div className="bg-[var(--accent-light)] rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Local & Responsive</h3>
              <p className="text-gray-600 text-sm">Based in Springfield, VA, we're a call away whenever you need us.</p>
            </div>
          </div>

          <h2 className="font-heading text-2xl font-bold text-gray-900 mb-4">Serving Springfield, VA and Surrounding Areas</h2>
          <p className="text-gray-600 leading-relaxed">
            Whether you're currently at home or preparing for discharge from a hospital or care
            facility, we work closely with you to ensure a seamless transition and consistent
            care that supports your recovery and overall well-being.
          </p>
        </div>
      </section>
    </div>
  )
}