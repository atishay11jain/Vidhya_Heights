'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import type { AdmissionFormData } from '@/types';
import { CLASS_OPTIONS } from '@/lib/data/admissions';

const schema = z.object({
  parentName: z.string().min(2, 'Parent name must be at least 2 characters'),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number'),
  email: z.string().email('Invalid email').optional().or(z.literal('')),
  address: z.string().min(5, 'Please enter your complete address'),
  childName: z.string().min(2, 'Child name must be at least 2 characters'),
  dob: z.string().min(1, 'Please select date of birth'),
  gender: z.string().min(1, 'Please select gender'),
  classApplying: z.string().min(1, 'Please select a class'),
  message: z.string().optional(),
});

export default function AdmissionForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<AdmissionFormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: AdmissionFormData) => {
    setSubmitError(null);
    try {
      const res = await fetch('/api/admission-enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.error ?? 'Submission failed');
      setSubmitted(true);
      reset();
    } catch (err: unknown) {
      setSubmitError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  };

  return (
    <section className="py-20 bg-[#FFFDF8] px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <span className="inline-block text-xs font-bold uppercase tracking-widest bg-[#FDE8F4] text-[#E91E8C] px-4 py-1.5 rounded-full mb-4">
            📝 Inquiry Form
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-[#0D1B40] mb-2">
            Apply for Admission
          </h2>
          <p className="text-[#5A6A8A]">Fill in the form and our team will contact you within 24 hours.</p>
        </div>

        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="bg-white rounded-3xl p-12 text-center shadow-card-hover border border-[#DDE6F8]"
            >
              <CheckCircle size={64} className="text-green-500 mx-auto mb-4" />
              <h3 className="font-display font-bold text-2xl text-[#0D1B40] mb-2">Inquiry Received!</h3>
              <p className="text-[#5A6A8A] mb-6">
                Thank you for your interest in Vidhya Heights Convent School. Our admissions team will
                contact you within 24 hours.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="px-6 py-3 bg-[#1352CC] text-white rounded-full font-bold text-sm hover:bg-[#081640] transition-colors"
              >
                Submit Another Inquiry
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit(onSubmit)}
              className="bg-white rounded-3xl p-8 shadow-card-hover border border-[#DDE6F8] space-y-6"
            >
              {/* Parent info */}
              <div>
                <h3 className="font-display font-bold text-lg text-[#0D1B40] mb-4 pb-2 border-b border-[#DDE6F8]">
                  👨‍👩‍👧 Parent / Guardian Details
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Parent/Guardian Name *" error={errors.parentName?.message}>
                    <input
                      {...register('parentName')}
                      placeholder="Full name"
                      className={inputClass(!!errors.parentName)}
                    />
                  </Field>
                  <Field label="Mobile Number *" error={errors.phone?.message}>
                    <input
                      {...register('phone')}
                      placeholder="10-digit mobile number"
                      className={inputClass(!!errors.phone)}
                    />
                  </Field>
                  <Field label="Email Address" error={errors.email?.message}>
                    <input
                      {...register('email')}
                      type="email"
                      placeholder="Optional"
                      className={inputClass(!!errors.email)}
                    />
                  </Field>
                  <Field label="Residential Address *" error={errors.address?.message}>
                    <input
                      {...register('address')}
                      placeholder="Area, City"
                      className={inputClass(!!errors.address)}
                    />
                  </Field>
                </div>
              </div>

              {/* Child info */}
              <div>
                <h3 className="font-display font-bold text-lg text-[#0D1B40] mb-4 pb-2 border-b border-[#DDE6F8]">
                  🧒 Child Details
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Child's Full Name *" error={errors.childName?.message}>
                    <input
                      {...register('childName')}
                      placeholder="Child's name"
                      className={inputClass(!!errors.childName)}
                    />
                  </Field>
                  <Field label="Date of Birth *" error={errors.dob?.message}>
                    <input
                      {...register('dob')}
                      type="date"
                      className={inputClass(!!errors.dob)}
                    />
                  </Field>
                  <Field label="Gender *" error={errors.gender?.message}>
                    <select {...register('gender')} className={inputClass(!!errors.gender)}>
                      <option value="">Select gender</option>
                      <option value="Boy">Boy</option>
                      <option value="Girl">Girl</option>
                    </select>
                  </Field>
                  <Field label="Class Applying For *" error={errors.classApplying?.message}>
                    <select {...register('classApplying')} className={inputClass(!!errors.classApplying)}>
                      <option value="">Select class</option>
                      {CLASS_OPTIONS.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </Field>
                </div>
              </div>

              {/* Message */}
              <Field label="Additional Message" error={undefined}>
                <textarea
                  {...register('message')}
                  rows={3}
                  placeholder="Any questions or specific requirements?"
                  className={`${inputClass(false)} resize-none`}
                />
              </Field>

              {submitError && (
                <p className="text-red-500 text-sm text-center bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                  ⚠️ {submitError}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-[#E91E8C] text-white rounded-xl font-bold text-base shadow-pink hover:bg-[#B5006E] disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 hover:-translate-y-0.5"
              >
                {isSubmitting ? '⏳ Submitting...' : '📨 Submit Admission Inquiry'}
              </button>

              <p className="text-center text-xs text-[#5A6A8A]">
                By submitting, you agree to be contacted by our admissions team.
              </p>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error: string | undefined;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-[#0D1B40] mb-1.5">{label}</label>
      {children}
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
}

function inputClass(hasError: boolean) {
  return `w-full px-4 py-3 rounded-xl border text-sm text-[#0D1B40] placeholder-[#5A6A8A]/60 focus:outline-none focus:ring-2 transition-all duration-200 ${
    hasError
      ? 'border-red-400 bg-red-50 focus:ring-red-300'
      : 'border-[#DDE6F8] bg-[#F8FAFF] focus:border-[#1352CC] focus:ring-[#1352CC]/20'
  }`;
}
