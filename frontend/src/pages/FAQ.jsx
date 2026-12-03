import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/ui/Card';
import PageMeta from '../components/common/PageMeta';
import { HelpCircle, ChevronDown } from 'lucide-react';

const FAQ_ITEMS = [
  {
    id: 'anonymity',
    question: 'Is EchoRoom truly anonymous?',
    answer: (
      <>
        EchoRoom provides <strong>public pseudonymity</strong>. When you register, your email address and password hash are kept private in the database and are never shown on public feeds, comments, or discussion rooms. Other users only see your generated or customized pseudonym (such as <span className="font-mono text-echo-text">QuietEcho#4021</span>). However, authorized platform moderators and security systems can review account records when investigating abuse or reported content. Read more in our{' '}
        <Link to="/privacy" className="text-echo-lavender hover:underline">Privacy Policy</Link>.
      </>
    ),
  },
  {
    id: 'visibility',
    question: 'Who can see my thoughts?',
    answer: (
      <>
        Published thoughts and comments are visible to anyone browsing the{' '}
        <Link to="/feed" className="text-echo-lavender hover:underline">Thought Stream</Link> or{' '}
        <Link to="/discover" className="text-echo-lavender hover:underline">Serendipity</Link> feed under your anonymous pseudonym. Saved bookmarks in{' '}
        <Link to="/saved" className="text-echo-lavender hover:underline">Saved Thoughts</Link> are private to your account.
      </>
    ),
  },
  {
    id: 'expiration',
    question: 'Can I delete or automatically expire thoughts?',
    answer: (
      <>
        Yes. On the{' '}
        <Link to="/create" className="text-echo-lavender hover:underline">Create Thought</Link> page, you can choose whether a thought stays permanent or expires after 24 hours, 3 days, or 7 days. Expired thoughts are immediately excluded from public feeds. You can also edit or delete your own thoughts directly from the thought&apos;s discussion page, or delete your own comments at any time.
      </>
    ),
  },
  {
    id: 'rooms',
    question: 'Are discussion rooms private?',
    answer: (
      <>
        <Link to="/rooms" className="text-echo-lavender hover:underline">Discussion Rooms</Link> require an authenticated EchoRoom account to join and read room history, and participants appear only under their pseudonyms. However, any signed-in member can see active rooms in the directory and join them unless the creator closes the room. Treat rooms as shared community spaces and avoid sharing personal identifying details.
      </>
    ),
  },
  {
    id: 'mental-health',
    question: 'Is EchoRoom a mental-health or emergency service?',
    answer: (
      <>
        No. EchoRoom is a peer-support community, not a mental-health service, medical provider, or emergency-response platform. Community replies are not guaranteed or monitored continuously. If you or someone else is in immediate danger, please contact local emergency services or visit our{' '}
        <Link to="/safety" className="text-echo-lavender hover:underline">Safety Guidelines</Link> for verified crisis support directories.
      </>
    ),
  },
];

export const FAQ = () => {
  const [openIds, setOpenIds] = useState(['anonymity']);

  const toggleItem = (id) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 py-2">
      <PageMeta
        title="Frequently Asked Questions | EchoRoom"
        description="Answers to common questions about anonymity, thought visibility, expiration, discussion rooms, and safety on EchoRoom."
        canonicalPath="/faq"
      />

      <div className="pb-3 border-b border-echo-border/60 space-y-1.5">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-echo-lavender/10 text-echo-lavender text-xs font-medium">
          <HelpCircle className="w-3 h-3" aria-hidden="true" />
          <span>Questions &amp; Answers</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-echo-text">Frequently Asked Questions</h1>
        <p className="text-xs text-echo-muted leading-relaxed">
          Clear, honest answers about how EchoRoom works.
        </p>
      </div>

      <div className="space-y-3">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openIds.includes(item.id);
          const panelId = `faq-panel-${item.id}`;
          const buttonId = `faq-button-${item.id}`;

          return (
            <Card key={item.id} padding="none" className="overflow-hidden">
              <h2 className="m-0">
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="w-full flex items-center justify-between gap-4 p-4 sm:p-5 text-left text-sm sm:text-base font-semibold text-echo-text hover:bg-echo-hover/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-echo-lavender/40"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-echo-muted shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-echo-lavender' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </h2>
              {isOpen && (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="px-4 sm:px-5 pb-4 sm:pb-5 pt-1 text-xs sm:text-sm text-echo-muted leading-relaxed border-t border-echo-border/40"
                >
                  {item.answer}
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default FAQ;
