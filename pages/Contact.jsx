import Section from "../src/components/Section";

export default function ContactPage() {
  return (
    <Section title="Contact" subtitle="Say hello 👋">
      <div className="max-w-2xl mx-auto">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Contact Info */}
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-theme-primary mb-3 transition-colors duration-300">Get in Touch</h3>
              <p className="text-theme-secondary leading-relaxed transition-colors duration-300">
                We'd love to hear from you! Whether you have questions about our flavors, 
                want to place a special order, or just want to say hello, we're here to help.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-theme-primary transition-colors duration-300">Email</h4>
                <p className="text-theme-secondary transition-colors duration-300">hello@frosty.com</p>
              </div>
              <div>
                <h4 className="font-medium text-theme-primary transition-colors duration-300">Phone</h4>
                <p className="text-theme-secondary transition-colors duration-300">(555) 123-4567</p>
              </div>
              <div>
                <h4 className="font-medium text-theme-primary transition-colors duration-300">Address</h4>
                <p className="text-theme-secondary transition-colors duration-300">123 Sweet Street<br />Ice Cream City, IC 12345</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h3 className="text-lg font-semibold text-theme-primary mb-4 transition-colors duration-300">Send us a message</h3>
            <form className="space-y-4">
              <div>
                <input 
                  placeholder="Your name" 
                  className="w-full rounded-lg border border-theme-primary bg-theme-primary px-4 py-3 text-sm text-theme-primary placeholder:text-theme-tertiary outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors duration-300" 
                />
              </div>
              <div>
                <input 
                  placeholder="Email address" 
                  type="email"
                  className="w-full rounded-lg border border-theme-primary bg-theme-primary px-4 py-3 text-sm text-theme-primary placeholder:text-theme-tertiary outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors duration-300" 
                />
              </div>
              <div>
                <textarea 
                  rows={4} 
                  placeholder="Your message..." 
                  className="w-full rounded-lg border border-theme-primary bg-theme-primary px-4 py-3 text-sm text-theme-primary placeholder:text-theme-tertiary outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 resize-none transition-colors duration-300" 
                />
              </div>
              <button 
                type="button" 
                onClick={() => alert("Message sent! We'll get back to you soon.")} 
                className="w-full rounded-lg bg-red-700 px-4 py-3 text-sm font-medium text-white hover:bg-red-800 transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </Section>
  );
}