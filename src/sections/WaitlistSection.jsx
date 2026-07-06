import { useState } from 'react';
import SectionContainer from '../components/SectionContainer';
import ScrollReveal from '../components/ScrollReveal';
import Button from '../components/Button';
import { useWaitlist } from '../contexts/WaitlistContext';
import { validateEmail, validatePhone } from '../utils/helpers';
import products from '../data/products.json';

const initialFormState = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  country: '',
  preferredColor: '',
  preferredSize: '',
  interestedProduct: '',
  message: '',
};

const countries = [
  'United States', 'Canada', 'United Kingdom', 'Germany', 'France',
  'Italy', 'Spain', 'Australia', 'Japan', 'United Arab Emirates',
  'India', 'Other',
];

const sizes = ['S', 'M', 'L', 'XL'];

const colors = ['Walnut Brown', 'Charcoal Black', 'Cream White', 'Deep Burgundy'];

export default function WaitlistSection() {
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const { addSubmission } = useWaitlist();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (formData.phone && !validatePhone(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    if (!formData.country) newErrors.country = 'Please select your country';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      addSubmission(formData);
      setLoading(false);
      setSuccess(true);
      setFormData(initialFormState);

      // Reset success message after a while
      setTimeout(() => setSuccess(false), 5000);
    }, 1500);
  };

  const inputClasses = (fieldName) =>
    `w-full px-4 py-3.5 bg-white border rounded-soft text-body-md text-dark-900 placeholder-fur-400 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent-500/30 focus:border-accent-500 ${
      errors[fieldName]
        ? 'border-red-300 focus:ring-red-500/30 focus:border-red-500'
        : 'border-fur-200 hover:border-fur-300'
    }`;

  const labelClasses = 'block text-body-sm font-medium text-primary-700 mb-1.5';

  return (
    <SectionContainer id="waitlist" spacing="section-xl">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          {/* Section Header */}
          <ScrollReveal animation="up">
            <div className="text-center mb-12 lg:mb-16">
              <span className="text-caption text-accent-600 tracking-[0.25em] uppercase block mb-4">
                Join the Waitlist
              </span>
              <h2 className="font-serif text-heading-lg md:text-heading-xl text-primary-900 mb-4 text-balance">
                Be the First to Experience Luxury
              </h2>
              <p className="text-body-md text-fur-600 leading-relaxed">
                Sign up for early access to our collections, exclusive previews, and a special launch discount.
              </p>
            </div>
          </ScrollReveal>

          {/* Success Message */}
          {success && (
            <ScrollReveal animation="scale">
              <div className="mb-8 p-6 rounded-soft bg-green-50 border border-green-200 text-center">
                <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
                  <svg className="w-7 h-7 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-serif text-heading-sm text-green-800 mb-2">
                  You're on the list!
                </h3>
                <p className="text-body-md text-green-600">
                  Thank you for joining the Classic Kashmir waitlist. We'll keep you updated on our launch.
                </p>
              </div>
            </ScrollReveal>
          )}

          {/* Form */}
          <ScrollReveal animation="up">
            <form onSubmit={handleSubmit} className="space-y-6 p-8 lg:p-10 bg-white rounded-gentle shadow-elegant border border-fur-100">
              {/* Name Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="firstName" className={labelClasses}>
                    First Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className={inputClasses('firstName')}
                    placeholder="John"
                  />
                  {errors.firstName && <p className="mt-1 text-caption text-red-500">{errors.firstName}</p>}
                </div>
                <div>
                  <label htmlFor="lastName" className={labelClasses}>
                    Last Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className={inputClasses('lastName')}
                    placeholder="Doe"
                  />
                  {errors.lastName && <p className="mt-1 text-caption text-red-500">{errors.lastName}</p>}
                </div>
              </div>

              {/* Email & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="email" className={labelClasses}>
                    Email Address <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={inputClasses('email')}
                    placeholder="john@example.com"
                  />
                  {errors.email && <p className="mt-1 text-caption text-red-500">{errors.email}</p>}
                </div>
                <div>
                  <label htmlFor="phone" className={labelClasses}>
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={inputClasses('phone')}
                    placeholder="+1 (555) 123-4567"
                  />
                  {errors.phone && <p className="mt-1 text-caption text-red-500">{errors.phone}</p>}
                </div>
              </div>

              {/* Country */}
              <div>
                <label htmlFor="country" className={labelClasses}>
                  Country <span className="text-red-400">*</span>
                </label>
                <select
                  id="country"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  className={inputClasses('country')}
                >
                  <option value="">Select your country</option>
                  {countries.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                {errors.country && <p className="mt-1 text-caption text-red-500">{errors.country}</p>}
              </div>

              {/* Preferences */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label htmlFor="preferredColor" className={labelClasses}>
                    Preferred Color
                  </label>
                  <select
                    id="preferredColor"
                    name="preferredColor"
                    value={formData.preferredColor}
                    onChange={handleChange}
                    className={inputClasses('preferredColor')}
                  >
                    <option value="">Select color</option>
                    {colors.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="preferredSize" className={labelClasses}>
                    Preferred Size
                  </label>
                  <select
                    id="preferredSize"
                    name="preferredSize"
                    value={formData.preferredSize}
                    onChange={handleChange}
                    className={inputClasses('preferredSize')}
                  >
                    <option value="">Select size</option>
                    {sizes.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="interestedProduct" className={labelClasses}>
                    Interested Product
                  </label>
                  <select
                    id="interestedProduct"
                    name="interestedProduct"
                    value={formData.interestedProduct}
                    onChange={handleChange}
                    className={inputClasses('interestedProduct')}
                  >
                    <option value="">Select product</option>
                    {products.map((p) => (
                      <option key={p.id} value={p.slug}>{p.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className={labelClasses}>
                  Message (Optional)
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className={inputClasses('message')}
                  placeholder="Any specific preferences or questions?"
                />
              </div>

              {/* Submit */}
              <div className="pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full"
                  loading={loading}
                >
                  Join Waitlist
                </Button>
              </div>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </SectionContainer>
  );
}
