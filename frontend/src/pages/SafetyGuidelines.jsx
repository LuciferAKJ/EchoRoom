import React from 'react';
import { Link } from 'react-router-dom';
import Card, { CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import PageMeta from '../components/common/PageMeta';
import { HeartHandshake, ShieldAlert, AlertTriangle, Flag, ExternalLink } from 'lucide-react';

export const SafetyGuidelines = () => {
  return (
    <div className="max-w-3xl mx-auto space-y-6 py-2">
      <PageMeta
        title="Safety Guidelines | EchoRoom"
        description="Community expectations, reporting tools, moderation limits, and crisis support boundaries on EchoRoom."
        canonicalPath="/safety"
      />

      <div className="pb-3 border-b border-echo-border/60 space-y-1.5">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-echo-lavender/10 text-echo-lavender text-xs font-medium">
          <HeartHandshake className="w-3 h-3" aria-hidden="true" />
          <span>Community Care &amp; Boundaries</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-echo-text">Safety &amp; Community Guidelines</h1>
        <p className="text-xs text-echo-muted leading-relaxed">
          EchoRoom is built for honest, compassionate reflection. These guidelines keep the space calm and respectful for everyone.
        </p>
      </div>

      {/* Urgent Support Banner */}
      <Card padding="lg" className="border-echo-coral/40 bg-echo-coral/5 space-y-3">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-echo-coral shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-2 text-xs sm:text-sm text-echo-muted leading-relaxed">
            <h2 className="text-base font-semibold text-echo-text">Self-Harm &amp; Urgent Support</h2>
            <p className="text-echo-text font-medium">
              EchoRoom is a peer-support community, not a mental-health service or emergency-response platform. Community replies are not guaranteed or monitored continuously.
            </p>
            <p>
              If you or someone you know is in immediate danger or experiencing a crisis, please contact your local emergency services right away or reach out to a trusted friend, family member, or healthcare professional.
            </p>
            <div className="flex flex-wrap gap-3 pt-1 text-xs">
              <a
                href="https://findahelpline.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-echo-surface border border-echo-border text-echo-lavender hover:border-echo-lavender/50 transition-colors"
              >
                <span>Find A Helpline (International Directory)</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
              <a
                href="https://988lifeline.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-echo-surface border border-echo-border text-echo-lavender hover:border-echo-lavender/50 transition-colors"
              >
                <span>988 Suicide &amp; Crisis Lifeline (US &amp; Canada)</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </Card>

      <Card padding="lg" className="space-y-3">
        <CardHeader className="mb-1">
          <div className="flex items-center gap-2">
            <HeartHandshake className="w-4 h-4 text-echo-lavender shrink-0" aria-hidden="true" />
            <CardTitle>Community Expectations</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="text-xs sm:text-sm text-echo-muted leading-relaxed">
          <ul className="list-disc pl-5 space-y-2">
            <li><strong className="text-echo-text">Respectful communication:</strong> Listen with empathy. Disagree gently if needed, and avoid judgmental or dismissive replies.</li>
            <li><strong className="text-echo-text">No harassment or threats:</strong> Hostility, bullying, hate speech, intimidation, or encouragement of harm are strictly prohibited.</li>
            <li><strong className="text-echo-text">No impersonation:</strong> Do not pretend to be another community member, moderator, or licensed professional.</li>
            <li><strong className="text-echo-text">Protect privacy:</strong> Never share another person&apos;s real name, address, phone number, social handles, or private information.</li>
            <li><strong className="text-echo-text">No spam:</strong> Do not post commercial promotions, repetitive links, or automated solicitations.</li>
            <li><strong className="text-echo-text">No harmful targeting:</strong> Do not single out individuals or groups for ridicule or coordinated negativity.</li>
          </ul>
        </CardContent>
      </Card>

      <Card padding="lg" className="space-y-3">
        <CardHeader className="mb-1">
          <div className="flex items-center gap-2">
            <Flag className="w-4 h-4 text-echo-periwinkle shrink-0" aria-hidden="true" />
            <CardTitle>Reporting &amp; Moderation</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-2.5 text-xs sm:text-sm text-echo-muted leading-relaxed">
          <p>
            <strong className="text-echo-text">Reporting inappropriate content:</strong> Signed-in members can flag thoughts using the report button on any thought details page. Reports are queued for human moderator review.
          </p>
          <p>
            <strong className="text-echo-text">Moderator review &amp; consequences:</strong> Moderators review reported content and may hide or remove violating posts. Repeated or severe violations can result in account restrictions or suspension.
          </p>
          <p>
            <strong className="text-echo-text">Moderation limitations:</strong> EchoRoom uses basic rule-based keyword checks alongside community reporting. Automated filters cannot reliably detect every harmful or nuanced message, which is why community reporting remains essential.
          </p>
        </CardContent>
      </Card>

      <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-echo-muted">
        <Link to="/privacy" className="text-echo-lavender hover:underline">
          Read Privacy Policy →
        </Link>
        <Link to="/faq" className="text-echo-lavender hover:underline">
          View FAQ →
        </Link>
      </div>
    </div>
  );
};

export default SafetyGuidelines;
