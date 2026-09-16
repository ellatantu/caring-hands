import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-16 px-6">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <h3 className="font-heading text-xl font-bold text-white mb-3">Caring Hands Caregiver</h3>
          <p className="text-sm text-gray-400">
            Compassionate, personalized in-home care for seniors and individuals with illness.
            Licensed and insured.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-3">Quick Links</h4>
          <ul className="flex flex-col gap-2 text-sm">
            <li><Link href="/" className="hover:text-white transition">Home</Link></li>
            <li><Link href="/services" className="hover:text-white transition">Services</Link></li>
            <li><Link href="/about" className="hover:text-white transition">About</Link></li>
            <li><Link href="/contact" className="hover:text-white transition">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-3">Contact</h4>
          <p className="text-sm text-gray-400">8348 Traford Ln #204<br />Springfield, VA 22152</p>
          <p className="text-sm text-gray-400 mt-2"><a href="tel:5714713222" className="hover:text-white transition">(571) 471-3222</a></p>
          <p className="text-sm text-gray-400 mt-2"><a href="tel:7033951701" className="hover:text-white transition">(703) 395-1701</a></p>
          <p className="text-sm text-gray-400"><a href="mailto:info@caringhandscaregiver.com" className="hover:text-white transition">info@caringhandscaregiver.com</a></p>
        </div>
      </div>
      <div className="max-w-5xl mx-auto border-t border-gray-700 mt-10 pt-6 text-center text-xs text-gray-500">
        &copy; 2026 Caring Hands Caregiver. All rights reserved.
      </div>
    </footer>
  )
}
