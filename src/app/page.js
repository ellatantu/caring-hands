import Link from 'next/link'

export default function Home() {
  return (
    <div>

      {/* =========================
          HERO SECTION
      ========================== */}
      <section className="relative text-white py-24 md:py-32 px-6 overflow-hidden min-h-[70vh] flex items-center">

        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1726481217193-80cff1c2c352?w=1600&auto=format&fit=crop&q=80')",
          }}
        ></div>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--accent)]/95 via-[var(--accent)]/70 to-[var(--accent)]/30"></div>

        {/* Hero Content */}
        <div className="max-w-4xl mx-auto text-center relative z-10 w-full">

          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-6 leading-tight">
            Compassionate In-Home Care for Your Loved Ones
          </h1>

          <p className="text-lg text-blue-100 mb-10 max-w-2xl mx-auto">
            Professional caregivers and specialists providing dignified,
            personalized care right at home — serving Springfield, VA and
            surrounding areas.
          </p>

          {/* Hero Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-stretch sm:items-center">

            {/* Consultation Button */}
            <Link
              href="/contact"
              className="bg-white text-[var(--accent)] hover:bg-blue-50 transition px-8 py-4 rounded-lg font-semibold"
            >
              Request a Free Consultation
            </Link>

            {/* Phone Numbers */}
            <div className="border-2 border-white rounded-lg px-6 py-3 flex flex-col items-center justify-center min-w-[230px]">

              <span className="text-xs text-blue-100 mb-1">
                Call us
              </span>

              <div className="flex flex-col items-center leading-tight gap-0.5">

                <a
                  href="tel:5714713222"
                  className="font-semibold hover:text-blue-200 transition"
                >
                  (571) 471-3222
                </a>

                <a
                  href="tel:7033951701"
                  className="font-semibold hover:text-blue-200 transition"
                >
                  (703) 395-1701
                </a>

                
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* =========================
          TRUST / FEATURES SECTION
      ========================== */}
      <section className="py-16 px-6 bg-white border-t border-b">

        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">

          {/* Licensed */}
          <div className="text-center p-6 rounded-2xl bg-[var(--accent-light)]">
            <div className="text-3xl mb-2">
              🛡️
            </div>

            <p className="font-heading text-xl font-bold text-[var(--accent)]">
              Licensed
            </p>

            <p className="text-gray-500 text-sm mt-1">
              &amp; Insured Agency
            </p>
          </div>


          {/* Background Checked */}
          <div className="text-center p-6 rounded-2xl bg-[var(--accent-light)]">
            <div className="text-3xl mb-2">
              ✅
            </div>

            <p className="font-heading text-xl font-bold text-[var(--accent)]">
              Background
            </p>

            <p className="text-gray-500 text-sm mt-1">
              Checked Caregivers
            </p>
          </div>


          {/* 24/7 */}
          <div className="text-center p-6 rounded-2xl bg-[var(--accent-light)]">
            <div className="text-3xl mb-2">
              🕐
            </div>

            <p className="font-heading text-xl font-bold text-[var(--accent)]">
              24/7
            </p>

            <p className="text-gray-500 text-sm mt-1">
              Care Availability
            </p>
          </div>


          {/* Free Consultation */}
          <div className="text-center p-6 rounded-2xl bg-[var(--accent-light)]">
            <div className="text-3xl mb-2">
              💬
            </div>

            <p className="font-heading text-xl font-bold text-[var(--accent)]">
              Free
            </p>

            <p className="text-gray-500 text-sm mt-1">
              Initial Consultation
            </p>
          </div>

        </div>
      </section>


      {/* =========================
          SERVICES SECTION
      ========================== */}
      <section className="py-20 md:py-24 px-6 bg-[var(--accent-light)]">

        <div className="max-w-5xl mx-auto text-center">

          <h2 className="font-heading text-3xl font-bold text-gray-900 mb-4">
            Real Compassion. Real Results.
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto mb-16">
            From companionship to personal care, every service is delivered
            right where your loved one is most comfortable — helping them
            maintain independence and dignity at home.
          </p>


          {/* Service Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* Companion Care */}
            <div className="bg-white rounded-2xl p-8 shadow-sm text-left hover:shadow-md transition">

              <h3 className="font-heading text-xl font-bold mb-3 text-gray-900">
                Companion Care
              </h3>

              <p className="text-gray-600 text-sm">
                Genuine friendship, conversation, meal preparation, light
                housekeeping, and errands.
              </p>

            </div>


            {/* Personal Care */}
            <div className="bg-white rounded-2xl p-8 shadow-sm text-left hover:shadow-md transition">

              <h3 className="font-heading text-xl font-bold mb-3 text-gray-900">
                Personal Care
              </h3>

              <p className="text-gray-600 text-sm">
                Bathing, grooming, dressing, and mobility assistance delivered
                with dignity.
              </p>

            </div>


            {/* Specialized Care */}
            <div className="bg-white rounded-2xl p-8 shadow-sm text-left hover:shadow-md transition">

              <h3 className="font-heading text-xl font-bold mb-3 text-gray-900">
                Specialized Care
              </h3>

              <p className="text-gray-600 text-sm">
                Support for Alzheimer's, Parkinson's, dementia, and
                post-surgery recovery.
              </p>

            </div>

          </div>


          {/* View Services */}
          <Link
            href="/services"
            className="inline-block mt-10 text-[var(--accent)] font-semibold hover:underline"
          >
            View All Services →
          </Link>

        </div>
      </section>


      {/* =========================
          HOW IT WORKS SECTION
      ========================== */}
      <section className="py-20 md:py-24 px-6 bg-white">

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* Image */}
          <div>
            <img
              src="https://images.unsplash.com/photo-1576560665905-28b4d4ea3380?w=800&auto=format&fit=crop&q=80"
              alt="Caregiver providing support"
              className="rounded-2xl shadow-md w-full h-80 object-cover"
            />
          </div>


          {/* Steps */}
          <div>

            <h2 className="font-heading text-3xl font-bold text-gray-900 mb-8">
              Your Path to Home Care
            </h2>


            <div className="flex flex-col gap-6">

              {/* Step 1 */}
              <div className="flex gap-4">

                <div className="w-10 h-10 shrink-0 rounded-full bg-[var(--accent)] text-white flex items-center justify-center font-bold">
                  1
                </div>

                <div>
                  <h3 className="font-semibold mb-1">
                    Free Consultation
                  </h3>

                  <p className="text-gray-500 text-sm">
                    One call, no pressure. We listen and understand your
                    family's situation.
                  </p>
                </div>

              </div>


              {/* Step 2 */}
              <div className="flex gap-4">

                <div className="w-10 h-10 shrink-0 rounded-full bg-[var(--accent)] text-white flex items-center justify-center font-bold">
                  2
                </div>

                <div>
                  <h3 className="font-semibold mb-1">
                    Custom Care Plan
                  </h3>

                  <p className="text-gray-500 text-sm">
                    We build a schedule and plan around your loved one's
                    actual needs.
                  </p>
                </div>

              </div>


              {/* Step 3 */}
              <div className="flex gap-4">

                <div className="w-10 h-10 shrink-0 rounded-full bg-[var(--accent)] text-white flex items-center justify-center font-bold">
                  3
                </div>

                <div>
                  <h3 className="font-semibold mb-1">
                    Care Begins
                  </h3>

                  <p className="text-gray-500 text-sm">
                    Your vetted caregiver arrives and care starts on your
                    schedule.
                  </p>
                </div>

              </div>

            </div>
          </div>

        </div>
      </section>


      {/* =========================
          FINAL CTA SECTION
      ========================== */}
      <section className="bg-[var(--accent)] text-white py-16 px-6 text-center">

        <h2 className="font-heading text-2xl font-bold mb-3">
          Your Loved One Deserves to Stay Home.
        </h2>

        <p className="text-blue-100 mb-6">
          One call. No pressure. We'll walk you through everything.
        </p>


        <div className="flex flex-col sm:flex-row gap-4 justify-center items-stretch sm:items-center">

          {/* Consultation */}
          <Link
            href="/contact"
            className="bg-white text-[var(--accent)] hover:bg-blue-50 transition px-8 py-4 rounded-lg font-semibold"
          >
            Get My Free Consultation
          </Link>


          {/* Phone Numbers */}
          <div className="border-2 border-white rounded-lg px-6 py-3 flex flex-col items-center justify-center min-w-[230px]">

            <span className="text-xs text-blue-100 mb-1">
              Call us
            </span>

            <div className="flex flex-col items-center leading-tight gap-0.5">

              <a
                href="tel:5714713222"
                className="font-semibold hover:text-blue-200 transition"
              >
                (571) 471-3222
              </a>

              <a
                href="tel:7033951701"
                className="font-semibold hover:text-blue-200 transition"
              >
                (703) 395-1701
              </a>

              
            </div>

          </div>

        </div>

      </section>

    </div>
  )
}
