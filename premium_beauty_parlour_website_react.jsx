export default function MyChoiceBeautyCare() {
  const services = [
    'Hair Cut',
    'Facial',
    'Bridal Makeup',
    'Hair Spa',
    'Threading',
    'Manicure',
    'Pedicure',
    'Hair Coloring',
    'Saree Draping',
  ];

  const features = [
    'Experienced Staff',
    'Hygienic Environment',
    'Bridal Makeup Specialists',
    'Premium Beauty Products',
    'Friendly Customer Service',
    'Affordable Packages',
  ];

  const gallery = [
    'Bridal Makeup',
    'Hair Styling',
    'Facial Treatments',
    'Salon Interior',
    'Customer Transformations',
    'Nail Art Designs',
  ];

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white font-sans">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 via-transparent to-amber-300/10"></div>

        <div className="relative max-w-7xl mx-auto px-6 py-24 lg:py-32 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/10 rounded-full px-4 py-2 mb-6 text-sm text-pink-200">
              ✨ Premium Beauty & Bridal Studio
            </div>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              Professional <span className="text-pink-400">Beauty Care</span> & Bridal Services
            </h1>

            <p className="text-lg text-gray-300 leading-relaxed mb-8 max-w-xl">
              Trusted beauty parlour in Hyderabad with premium beauty, skincare,
              hair styling, and bridal makeup services designed to make you look elegant and confident.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-pink-500 hover:bg-pink-600 transition px-7 py-3 rounded-2xl text-lg font-medium shadow-lg shadow-pink-500/30">
                Book Appointment
              </button>

              <button className="border border-white/20 hover:bg-white/10 transition px-7 py-3 rounded-2xl text-lg font-medium backdrop-blur-md">
                View Services
              </button>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-sm text-gray-300">
              <div>
                ⭐ <span className="font-semibold text-white">4.9 Rating</span>
              </div>
              <div>
                💖 <span className="font-semibold text-white">597+ Reviews</span>
              </div>
              <div>
                📍 Hyderabad, Telangana
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -top-8 -left-8 w-40 h-40 bg-pink-500/20 blur-3xl rounded-full"></div>
            <div className="absolute bottom-0 right-0 w-40 h-40 bg-amber-300/10 blur-3xl rounded-full"></div>

            <div className="relative bg-white/10 border border-white/10 backdrop-blur-xl rounded-[32px] p-8 shadow-2xl">
              <div className="aspect-[4/5] rounded-[24px] bg-gradient-to-br from-pink-400 via-rose-300 to-amber-200 flex items-center justify-center text-black text-center p-8">
                <div>
                  <h2 className="text-4xl font-bold mb-4">My Choice Beauty Care</h2>
                  <p className="text-lg font-medium">
                    Premium Beauty, Hair & Bridal Makeup Services
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-pink-400 uppercase tracking-[0.3em] text-sm mb-4">
              About Us
            </div>

            <h2 className="text-4xl font-bold mb-6 leading-tight">
              Beauty, Elegance & Professional Care
            </h2>

            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              My Choice Beauty Care is a trusted beauty parlour in Hyderabad offering professional beauty,
              skincare, and bridal makeup services. We focus on customer satisfaction, hygiene,
              and quality beauty treatments at affordable prices.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-md"
                >
                  ✨ {feature}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="h-72 rounded-3xl bg-gradient-to-br from-pink-400 to-rose-200"></div>
            <div className="h-56 mt-16 rounded-3xl bg-gradient-to-br from-amber-200 to-pink-100"></div>
            <div className="h-56 rounded-3xl bg-gradient-to-br from-white to-pink-200"></div>
            <div className="h-72 -mt-16 rounded-3xl bg-gradient-to-br from-rose-300 to-amber-100"></div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-white/[0.03] border-y border-white/10 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="text-pink-400 uppercase tracking-[0.3em] text-sm mb-4">
              Our Services
            </div>

            <h2 className="text-4xl font-bold mb-4">
              Premium Salon & Beauty Services
            </h2>

            <p className="text-gray-300 max-w-2xl mx-auto text-lg">
              Experience professional beauty treatments and bridal services tailored to your style and comfort.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="group bg-white/5 border border-white/10 hover:border-pink-400/40 transition rounded-3xl p-8 backdrop-blur-md hover:-translate-y-1"
              >
                <div className="w-14 h-14 rounded-2xl bg-pink-500/20 flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition">
                  💄
                </div>

                <h3 className="text-2xl font-semibold mb-3">{service}</h3>

                <p className="text-gray-400 leading-relaxed">
                  Professional and affordable beauty care service with premium customer experience.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="bg-gradient-to-r from-pink-500/10 to-amber-200/10 border border-white/10 rounded-[36px] p-10 backdrop-blur-xl">
          <div className="grid lg:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-pink-400 mb-3">4.9⭐</div>
              <p className="text-gray-300 text-lg">Google Rating</p>
            </div>

            <div>
              <div className="text-5xl font-bold text-pink-400 mb-3">597+</div>
              <p className="text-gray-300 text-lg">Happy Reviews</p>
            </div>

            <div>
              <div className="text-5xl font-bold text-pink-400 mb-3">100%</div>
              <p className="text-gray-300 text-lg">Customer Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 bg-white/[0.03] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="text-pink-400 uppercase tracking-[0.3em] text-sm mb-4">
              Gallery
            </div>

            <h2 className="text-4xl font-bold mb-4">
              Our Beauty Transformations
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {gallery.map((item, index) => (
              <div
                key={index}
                className="relative overflow-hidden rounded-[30px] h-80 bg-gradient-to-br from-pink-300 to-amber-100 group"
              >
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition"></div>

                <div className="absolute bottom-0 left-0 right-0 p-6 text-black">
                  <h3 className="text-2xl font-bold">{item}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <div className="text-pink-400 uppercase tracking-[0.3em] text-sm mb-4">
              Contact Us
            </div>

            <h2 className="text-4xl font-bold mb-6">
              Book Your Beauty Appointment Today
            </h2>

            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              Visit My Choice Beauty Care for premium salon services, bridal makeup,
              skincare treatments, and professional beauty care.
            </p>

            <div className="space-y-6">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
                <div className="text-gray-400 mb-1">Phone</div>
                <div className="text-xl font-semibold">085001 12896</div>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
                <div className="text-gray-400 mb-1">Address</div>
                <div className="text-lg font-medium">
                  Road No. 8, near Kakathiya School, B.N Reddy Nagar, Hyderabad, Telangana 500070
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 backdrop-blur-xl">
            <h3 className="text-3xl font-bold mb-8">Business Hours</h3>

            <div className="space-y-4">
              {[
                ['Monday', '10:00 AM – 9:00 PM'],
                ['Tuesday', '9:30 AM – 9:00 PM'],
                ['Wednesday', '9:30 AM – 9:00 PM'],
                ['Thursday', '9:30 AM – 9:00 PM'],
                ['Friday', '9:30 AM – 9:00 PM'],
                ['Saturday', '9:30 AM – 9:00 PM'],
                ['Sunday', '9:30 AM – 9:00 PM'],
              ].map(([day, time], index) => (
                <div
                  key={index}
                  className="flex justify-between items-center border-b border-white/10 pb-3 text-gray-300"
                >
                  <span>{day}</span>
                  <span>{time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 text-center text-gray-400">
        <div className="text-xl font-semibold text-white mb-2">
          My Choice Beauty Care
        </div>

        <p>
          Best Beauty Parlour in Hyderabad • Bridal Makeup • Hair Spa • Premium Salon Services
        </p>
      </footer>
    </div>
  );
}
