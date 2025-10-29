import { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle, Phone, AlertCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // EmailJS Configuration
      const serviceID = 'service_v8e8aee';
      const templateID = 'YOUR_TEMPLATE_ID'; // Replace with your actual template ID
      const publicKey = 'YOUR_PUBLIC_KEY';   // Replace with your actual public key

      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        message: formData.message,
        to_email: 'pawanachyutanand@gmail.com',
      };

      await emailjs.send(serviceID, templateID, templateParams, publicKey);
      
      setIsSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      
      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    } catch (error) {
      console.error('EmailJS Error:', error);
      
      // Fallback to mailto link
      const subject = encodeURIComponent(`Portfolio Contact: Message from ${formData.name}`);
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      );
      const mailtoLink = `mailto:pawanachyutanand@gmail.com?subject=${subject}&body=${body}`;
      
      window.open(mailtoLink, '_blank');
      setError('Opened your email client as backup. You can also contact me directly via email.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="section-padding bg-slate-50 dark:bg-slate-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-rose-400/10 dark:bg-rose-600/10 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-indigo-400/10 dark:bg-indigo-600/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>

      <div className="container-custom relative z-10">
        <div className="text-center mb-20 animate-slide-up">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-slate-900 dark:text-white">Get In </span>
            <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Have a question or want to work together? Feel free to reach out!
          </p>
        </div>

          <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
            <div className="animate-slide-up" style={{ animationDelay: '200ms' }}>
              <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">
                Contact Information
              </h3>

              <div className="space-y-8 mb-10">
                <div className="flex items-start gap-6 group">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-500/25 group-hover:scale-110 transition-transform duration-300">
                    <Mail className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white mb-2 text-lg">Email</h4>
                    <a
                      href="mailto:pawanachyutanand@gmail.com"
                      className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-lg"
                    >
                      pawanachyutanand@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-purple-500/25 group-hover:scale-110 transition-transform duration-300">
                    <Phone className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white mb-2 text-lg">Phone</h4>
                    <a
                      href="tel:+919030816513"
                      className="text-slate-600 dark:text-slate-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors text-lg"
                    >
                      +91 9030816513
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-emerald-500/25 group-hover:scale-110 transition-transform duration-300">
                    <MapPin className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white mb-2 text-lg">Location</h4>
                    <p className="text-slate-600 dark:text-slate-300 text-lg">Hyderabad, India</p>
                  </div>
                </div>
              </div>

              <div className="card-modern bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-slate-700 dark:to-slate-800 group hover:scale-105 transition-all duration-500">
                <div className="p-8">
                  <h4 className="font-bold text-slate-900 dark:text-white mb-4 text-xl group-hover:gradient-text transition-all duration-300">Let's Connect!</h4>
                  <p className="text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
                    I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
                  </p>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    Whether you have a question or just want to say hi, I'll try my best to get back to you!
                  </p>
                  <div className="flex gap-3 mt-6">
                    <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full animate-pulse"></div>
                    <div className="w-2 h-2 bg-gradient-to-r from-cyan-500 to-teal-500 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                    <div className="w-2 h-2 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="animate-slide-up" style={{ animationDelay: '400ms' }}>
              <div className="card-modern p-8 h-full">
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="animate-slide-up" style={{ animationDelay: '500ms' }}>
                    <label htmlFor="name" className="block text-slate-700 dark:text-slate-300 font-medium mb-3 text-lg">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-600 rounded-2xl focus:border-blue-500 dark:focus:border-blue-400 focus:outline-none transition-all duration-300 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400"
                      placeholder="Your name"
                    />
                  </div>

                  <div className="animate-slide-up" style={{ animationDelay: '600ms' }}>
                    <label htmlFor="email" className="block text-slate-700 dark:text-slate-300 font-medium mb-3 text-lg">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-600 rounded-2xl focus:border-blue-500 dark:focus:border-blue-400 focus:outline-none transition-all duration-300 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div className="animate-slide-up" style={{ animationDelay: '700ms' }}>
                    <label htmlFor="message" className="block text-slate-700 dark:text-slate-300 font-medium mb-3 text-lg">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-600 rounded-2xl focus:border-blue-500 dark:focus:border-blue-400 focus:outline-none transition-all duration-300 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 resize-none"
                      placeholder="Your message..."
                    />
                  </div>

                  {error && (
                    <div className="flex items-center gap-3 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-400/30 rounded-2xl text-red-700 dark:text-red-400">
                      <AlertCircle className="w-5 h-5 flex-shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitted || isLoading}
                    className={`w-full px-8 py-5 rounded-2xl font-semibold text-lg transition-all duration-500 flex items-center justify-center gap-3 animate-slide-up ${
                      isSubmitted
                        ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/25'
                        : isLoading
                        ? 'bg-slate-400 dark:bg-slate-600 text-white cursor-not-allowed'
                        : 'btn-primary hover:scale-105 hover:shadow-xl hover:shadow-blue-500/25'
                    }`}
                    style={{ animationDelay: '800ms' }}
                  >
                    {isSubmitted ? (
                      <>
                        <CheckCircle className="w-6 h-6" />
                        Message Sent Successfully!
                      </>
                    ) : isLoading ? (
                      <>
                        <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Sending Message...
                      </>
                    ) : (
                      <>
                        <Send className="w-6 h-6" />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
    </section>
  );
};

export default Contact;
