import React from 'react';

export const FAQView: React.FC<{onPageChange?: (page: string) => void}> = () => {
  return (
    <section className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Common Questions</h1>
      <dl className="space-y-4">
        <div>
          <dt className="font-semibold">How can I track my goods?</dt>
          <dd className="ml-4 text-text-secondary">Enter your tracking number on the tracking page. You will see the latest update.</dd>
        </div>
        <div>
          <dt className="font-semibold">How do I contact support?</dt>
          <dd className="ml-4 text-text-secondary">Use WhatsApp, email, or the phone number on our help page.</dd>
        </div>
        <div>
          <dt className="font-semibold">Can I save my tracking numbers?</dt>
          <dd className="ml-4 text-text-secondary">Sign in and select “Save to My Page” after tracking your goods.</dd>
        </div>
      </dl>
    </section>
  );
};
