export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="w-full px-6">
        <div className="section-fade">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Get In Touch</h2>
          <div className="mx-auto text-center">
            <div className="bg-white rounded-lg p-8 shadow-lg">
              <h3 className="text-2xl font-semibold mb-4 text-gray-700">Let's Connect</h3>
              <p className="text-gray-600 mb-6">I'm always interested in new opportunities and collaborations. Feel free to reach out!</p>
              <div className="space-y-4">
                <div className="flex items-center justify-center space-x-2">
                  <svg className="w-5 h-5 text-black" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                  </svg>
                  <span className="text-gray-700">roylimin18@gmail.com</span>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <svg className="w-5 h-5 text-black" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.017 11.215c-.3-.5-.8-.8-1.4-.8-.6 0-1.1.3-1.4.8-.3.5-.3 1.1 0 1.6.3.5.8.8 1.4.8.6 0 1.1-.3 1.4-.8.3-.5.3-1.1 0-1.6zM21.147 19.085c0 .6-.4 1-1 1H3.853c-.6 0-1-.4-1-1V4.915c0-.6.4-1 1-1h16.294c.6 0 1 .4 1 1v14.17z"/>
                  </svg>
                  <span className="text-gray-700">La Consolacion University Philippines</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}


