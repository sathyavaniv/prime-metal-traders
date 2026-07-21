import { useState } from 'react';
import emailjs from '@emailjs/browser';
import SectionTitle from '../common/SectionTitle';

const ContactSection = ({ profile }) => {
  const [form, setForm] = useState({
    first_name: '',
    last_name: '',
    business_name: '',
    email: '',
    phone: '',
    address_line1: '',
    address_line2: '',
    city: '',
    state: '',
    zip: '',
    found: '',
    interests: '',
    estimated_weight: '',
    scrap_amount: '',
    year_make_model: '',
    message: '',
    file: null
  });
  const [status, setStatus] = useState('');

  const handleChange = (event) => {
    const { name, value, files } = event.target;
    if (files) {
      setForm((prev) => ({ ...prev, [name]: files[0] }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    const payload = { ...form };
    // Convert file to name for demo send
    if (form.file) payload.fileName = form.file.name;

    if (!serviceId || !templateId || !publicKey) {
      setStatus('Demo mode: form captured locally. Configure EmailJS for real submissions.');
      setForm({
        first_name: '', last_name: '', business_name: '', email: '', phone: '', address_line1: '', address_line2: '', city: '', state: '', zip: '', found: '', interests: '', estimated_weight: '', scrap_amount: '', year_make_model: '', message: '', file: null
      });
      return;
    }

    try {
      await emailjs.send(serviceId, templateId, payload, publicKey);
      setStatus('Form submitted successfully.');
      setForm({
        first_name: '', last_name: '', business_name: '', email: '', phone: '', address_line1: '', address_line2: '', city: '', state: '', zip: '', found: '', interests: '', estimated_weight: '', scrap_amount: '', year_make_model: '', message: '', file: null
      });
    } catch (err) {
      setStatus('Unable to submit now. Please try again later.');
    }
  };

  return (
    <section id="contact" className="bg-white py-24">
      <div className="container-padding mx-auto">
        <div className=" text-black rounded-4xl">
          <div>
              <h2 className="text-2xl font-bold">Please provide the following information.</h2>
              <p className="mt-3">Fill out the form below and our team will get back to you with a personalized quote for your recycling needs</p>
            </div>
          <div className=" grid-cols-1 md:grid-cols-2 gap-8 items-start">
            <form onSubmit={handleSubmit} id="get-quote-form" className="w-full">
              <div className="bg-white rounded-4xl p-6 text-slate-900 shadow-sm">
                <div className="grid gap-4 md:grid-cols-3">
                  <input name="first_name" value={form.first_name} onChange={handleChange} required placeholder="First Name" className="col-span-1 rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-orange-500" />
                  <input name="last_name" value={form.last_name} onChange={handleChange} required placeholder="Last Name" className="col-span-1 rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-orange-500" />
                  <input name="business_name" value={form.business_name} onChange={handleChange} placeholder="Business Name" className="col-span-1 rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-orange-500" />
                </div>

                <div className="grid gap-4 md:grid-cols-3 mt-4">
                  <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="Email Address" className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-orange-500" />
                  <input name="phone" type="tel" value={form.phone} onChange={handleChange} required placeholder="Phone Number" className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-orange-500" />
                  <input name="address_line1" value={form.address_line1} onChange={handleChange} required placeholder="Address" className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-orange-500" />
                </div>

                <div className="grid gap-4 md:grid-cols-3 mt-4">
                  <input name="address_line2" value={form.address_line2} onChange={handleChange} placeholder="Address Line 2" className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-orange-500" />
                  <input name="city" value={form.city} onChange={handleChange} required placeholder="City" className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-orange-500" />
                  <input name="state" value={form.state} onChange={handleChange} required placeholder="State" className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-orange-500" />
                </div>

                <div className="grid gap-4 md:grid-cols-3 mt-4">
                  <input name="zip" value={form.zip} onChange={handleChange} required placeholder="Zip Code" className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-orange-500" />
                  <select name="found" value={form.found} onChange={handleChange} required className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-orange-500">
                    <option value="">- How did you find us? -</option>
                    <option>Google</option>
                    <option>Social Media</option>
                    <option>Referral</option>
                    <option>Other</option>
                  </select>
                  <select name="interests" value={form.interests} onChange={handleChange} required className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-orange-500">
                    <option value="">- Area of Interest -</option>
                    <option>Sell My Scrap</option>
                    <option>Donate</option>
                    <option>Junk Car</option>
                  </select>
                </div>

                {form.interests === 'Sell My Scrap' && (
                  <div className="mt-4">
                    <input name="estimated_weight" value={form.estimated_weight} onChange={handleChange} placeholder="Estimated Weight" className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-orange-500" />
                  </div>
                )}

                {form.interests === 'Donate' && (
                  <div className="mt-4">
                    <input name="scrap_amount" value={form.scrap_amount} onChange={handleChange} placeholder="Amount of Scrap" className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-orange-500" />
                  </div>
                )}

                {form.interests === 'Junk Car' && (
                  <div className="mt-4">
                    <input name="year_make_model" value={form.year_make_model} onChange={handleChange} placeholder="Year | Make | Model" className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-orange-500" />
                  </div>
                )}

                <div className="mt-4">
                  <label className="block mb-2 font-medium text-slate-700">Upload Photo</label>
                  <input name="file" onChange={handleChange} type="file" accept=".jpg,.jpeg,.png,.gif" className="w-full" />
                  {form.file && <p className="mt-2 text-sm text-slate-600">Selected file: {form.file.name}</p>}
                </div>

                <div className="mt-4">
                  <label className="block mb-2 font-medium text-slate-700">Your message</label>
                  <textarea name="message" value={form.message} onChange={handleChange} rows={4} className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-orange-500" />
                </div>

                <div className="mt-6 text-left">
                  <button type="submit" className="ff-btn ff-btn-submit ff-btn-md rounded-full bg-orange-500 px-6 py-3 text-white font-bold hover:bg-orange-600">Submit Form</button>
                </div>

                {status && <p className="mt-4 rounded-2xl bg-orange-50 p-4 text-sm font-semibold text-orange-700">{status}</p>}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
