"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

const faqs = [
  {
    question: "How long does a transfer take?",
    answer: "Most transfers are completed within minutes. Bank transfers may take 1-2 business days depending on the receiving bank. Mobile money and cash pickup are usually instant.",
  },
  {
    question: "What are the fees for sending money?",
    answer: "We offer free transfers for amounts over £100. For smaller amounts, there&apos;s a flat fee of £1.99. Delivery method fees may apply: Bank transfer is free, Mobile money is £0.50, and Cash pickup is £1.99.",
  },
  {
    question: "Is Prime Remit safe to use?",
    answer: "Absolutely! We are regulated by the FCA (Financial Conduct Authority) and use bank-level 256-bit encryption. All transactions are monitored 24/7 for fraud prevention.",
  },
  {
    question: "Which countries can I send money to?",
    answer: "We currently support transfers to over 50 countries across Africa and Asia, including Nigeria, Ghana, Kenya, India, Pakistan, Philippines, Bangladesh, Ethiopia, Uganda, Tanzania, Somalia, and many more.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept debit cards, credit cards (Visa, Mastercard), bank transfers, Apple Pay, and Google Pay. All payment methods are secure and encrypted.",
  },
  {
    question: "How do I track my transfer?",
    answer: "You can track your transfer in real-time through our app or website. We also send email and SMS notifications at every stage of the transfer process.",
  },
  {
    question: "What documents do I need to send money?",
    answer: "For your first transfer, you&apos;ll need to verify your identity with a valid government-issued ID (passport, driving license, or national ID) and proof of address. This is a one-time process required by regulations.",
  },
  {
    question: "Can I cancel a transfer?",
    answer: "You can cancel a transfer before it&apos;s been processed. Once the money has been sent, cancellation may not be possible. Contact our support team immediately if you need to cancel.",
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="help" className="py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Got questions? We&apos;ve got answers.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-3xl">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-xl border border-border bg-card"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="flex w-full items-center justify-between px-6 py-4 text-left transition-colors hover:bg-secondary/50"
                >
                  <span className="font-medium text-card-foreground">{faq.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 text-muted-foreground transition-transform ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openIndex === index && (
                  <div className="border-t border-border px-6 py-4">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground">
            Still have questions?{" "}
            <a href="#" className="font-medium text-primary hover:underline">
              Contact our support team
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
