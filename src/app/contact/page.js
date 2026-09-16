import ContactForm from '../components/ContactForm'

export const metadata = {
  title: 'Contact Us | Caring Hands Caregiver',
  description: 'Get in touch with Caring Hands Caregiver for a free consultation. Serving Springfield, VA and surrounding areas.',
}

export default function Contact() {
  return (
    <div>
      <section className="bg-[var(--accent)] text-white py-20 px-6 text-center">
        <h1 className="font-heading text-4xl font-bold mb-4">Get In Touch</h1>
        <p className="text-blue-100 max-w-2xl mx-auto">
          One call, no pressure. We're here to answer your questions and help you find the right care.
        </p>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <img
              src="https://images.unsplash.com/photo-1773227059334-38d10a9075f2?w=800&auto=format&fit=crop&q=80"
              alt="Caregiver support"
              className="rounded-2xl shadow-md w-full h-56 object-cover mb-6"
            />
            <h2 className="font-heading text-2xl font-bold text-gray-900 mb-6">Contact Information</h2>
            <div className="space-y-4 text-gray-600">
              <p><span className="font-semibold text-gray-900">Address:</span><br />8348 Traford Ln #204, Springfield, VA 22152</p>
              <p><span className="font-semibold text-gray-900">Phone:</span><br /><a href="tel:" className="text-[var(--accent)] hover:underline">(571) 471-3222</a></p>
              <p><span className="font-semibold text-gray-900"></span><a href="tel:7033951701" className="text-[var(--accent)] hover:underline">(703) 395-1701</a></p>
              <p><span className="font-semibold text-gray-900">Email:</span><br /><a href="mailto:info@caringhandscaregiver.com" className="text-[var(--accent)] hover:underline">info@caringhandscaregiver.com</a></p>
            </div>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-bold text-gray-900 mb-6">Request a Free Consultation</h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  )
}
