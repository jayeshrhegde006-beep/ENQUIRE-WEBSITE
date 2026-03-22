import InquiryForm from '@/components/inquiry-form'

export const metadata = {
  title: 'Customer Inquiry Form',
  description: 'Submit your inquiry to our team',
}

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4 py-12">
      <InquiryForm />
    </main>
  )
}
