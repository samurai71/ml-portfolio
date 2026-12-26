import '../globals.css'
import { ThemeSwitcher } from '@/components/theme-switcher'

export default function Privacy() {
  return (
    <div className="relative flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <div className="absolute right-6 top-6">
        <ThemeSwitcher />
      </div>
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <h1>Privacy Policy for Mark Landeryou's Portfolio</h1>
        <p>Last updated: [Date]</p>
        <p>
          This Privacy Policy describes how Mark Landeryou's Portfolio ("we,"
          "us," or "our") collects, uses, and shares personal information when
          you visit and interact with our website. Please review this policy
          carefully.
        </p>
        <h2>1. Information We Collect</h2>
        <p>
          <span className="font-bold">**Personal Information:**</span> We may
          collect personal information, including but not limited to, your name,
          email address, postal address, and phone number when you provide it
          voluntarily.
        </p>
        <p>
          <span className="font-bold">*Usage Data:**</span> We collect
          information about how you use our website, such as your IP address,
          browser type, and operating system.
        </p>
        <h2>2. How We Use Your Information</h2>
        <p>We use the collected information for the following purposes:</p>
        To provide you with the products or services you request.
        <ul>
          <li> - To improve and optimize our website.</li>
          <li>
            - To communicate with you, respond to inquiries, and provide
            customer support.
          </li>
          <li>
            {' '}
            - To send newsletters or marketing materials if you have consented
            to receive them.
          </li>
          <li>
            - To comply with legal obligations, including those outlined in the{' '}
            <span className="font-bold">
              **Personal Information Protection and Electronic Documents Act**
              (*PIPEDA*)
            </span>
            .
          </li>
        </ul>
        <h2>3. Sharing Your Information</h2>
        <p>
          We may share your personal information in the following circumstances:
        </p>
        With service providers who help us operate our website. With your
        explicit consent. In response to legal requests or to protect our
        rights.
        <h2>4. Cookies and Tracking Technologies</h2>
        <p>
          We may use cookies and similar tracking technologies to enhance your
          browsing experience and collect data about your usage patterns. You
          can manage your cookie preferences.
        </p>
        <h2>5. Your Privacy Rights</h2>
        <p>
          You have the right to access, update, or delete your personal
          information in accordance with PIPEDA. To exercise these rights or for
          any privacy-related inquiries, please contact us at [Your Contact
          Information].
        </p>
        <h2>6. Security</h2>
        <p>
          We take measures to protect your personal information but cannot
          guarantee absolute security. By using our website, you acknowledge and
          accept the associated risks.
        </p>
        <h2>7. Changes to This Privacy Policy</h2>
        <p>
          We may update this Privacy Policy to reflect changes in our practices
          or legal requirements, including any updates to PIPEDA. We will post
          the updated policy on our website with the revised effective date.
        </p>
        <h2>8. Contact Information</h2>
        <p>
          If you have questions or concerns about this Privacy Policy, please
          contact us at [Your Contact Information].
        </p>
        <p>
          This revision emphasizes PIPEDA compliance and your commitment to
          respecting the privacy rights of your users in accordance with
          Canadian privacy laws.
        </p>
      </main>
    </div>
  )
}
