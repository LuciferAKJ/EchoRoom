import React from 'react';
import { Link } from 'react-router-dom';
import Card, { CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import PageMeta from '../components/common/PageMeta';
import { Lock, Database, Clock, Eye, Shield, Server, Trash2 } from 'lucide-react';

export const PrivacyPolicy = () => {
  return (
    <div className="max-w-3xl mx-auto space-y-6 py-2">
      <PageMeta
        title="Privacy Policy | EchoRoom"
        description="Learn how EchoRoom collects, uses, stores, and protects your account credentials and anonymous community contributions."
        canonicalPath="/privacy"
      />

      <div className="pb-3 border-b border-echo-border/60 space-y-1.5">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-echo-lavender/10 text-echo-lavender text-xs font-medium">
          <Lock className="w-3 h-3" aria-hidden="true" />
          <span>Transparency &amp; Data Practices</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-echo-text">Privacy Policy</h1>
        <p className="text-xs text-echo-muted leading-relaxed">
          An honest explanation of how EchoRoom handles your account information, anonymous persona, and community posts.
        </p>
      </div>

      <div className="space-y-4">
        <Card padding="lg" className="space-y-3">
          <CardHeader className="mb-1">
            <div className="flex items-center gap-2">
              <Database className="w-4 h-4 text-echo-lavender shrink-0" aria-hidden="true" />
              <CardTitle>1. Information We Collect</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-2 text-xs sm:text-sm text-echo-muted leading-relaxed">
            <p>When you create an account or interact with EchoRoom, the application stores only the data needed to run its features:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li><strong className="text-echo-text">Email address &amp; password hash:</strong> Used solely for login and account authentication. Passwords are hashed using bcrypt before storage and are never stored in plain text.</li>
              <li><strong className="text-echo-text">Anonymous display identity:</strong> Your generated or customized pseudonym (for example, <span className="font-mono text-echo-text">QuietEcho#4021</span>), avatar color, and optional short bio.</li>
              <li><strong className="text-echo-text">Thoughts, emotion categories &amp; topics:</strong> Content you publish, its selected emotion tag, optional topic tags, and expiration setting.</li>
              <li><strong className="text-echo-text">Comments &amp; empathy responses:</strong> Replies you write on thoughts and the empathy reactions you toggle.</li>
              <li><strong className="text-echo-text">Saved thoughts:</strong> Private bookmarks linking your account to thoughts you choose to save.</li>
              <li><strong className="text-echo-text">Discussion-room messages:</strong> Messages sent inside live discussion rooms and room metadata.</li>
              <li><strong className="text-echo-text">Reports &amp; moderation records:</strong> Content reports submitted by community members and moderation review actions.</li>
            </ul>
          </CardContent>
        </Card>

        <Card padding="lg" className="space-y-3">
          <CardHeader className="mb-1">
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4 text-echo-periwinkle shrink-0" aria-hidden="true" />
              <CardTitle>2. How Information Is Used &amp; Public Visibility</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-2.5 text-xs sm:text-sm text-echo-muted leading-relaxed">
            <p>
              Account information is used to authenticate your session, associate your anonymous display identity with your posts so you can edit or delete them, power empathy reactions and bookmarks, and enforce community safety rules.
            </p>
            <p>
              <strong className="text-echo-text">Public visibility:</strong> Any thought, emotion tag, topic, or comment you publish is visible to other community members (and visitors browsing the public stream) under your anonymous pseudonym.
            </p>
            <p>
              <strong className="text-echo-text">Anonymous identity limitations:</strong> EchoRoom provides <em>public pseudonymity</em>—your email address is never shown on public feeds or WebSocket rooms. However, authorized platform administrators and security/moderation systems can link reported content or abusive activity to the underlying account when enforcing platform safety.
            </p>
          </CardContent>
        </Card>

        <Card padding="lg" className="space-y-3">
          <CardHeader className="mb-1">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-echo-coral shrink-0" aria-hidden="true" />
              <CardTitle>3. Thought Expiration &amp; Authentication</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-2.5 text-xs sm:text-sm text-echo-muted leading-relaxed">
            <p>
              <strong className="text-echo-text">Thought expiration:</strong> When creating a thought, you can choose for it to remain permanent or expire after 24 hours, 3 days, or 7 days. Once the expiration time passes, EchoRoom immediately excludes the thought from public feed and discovery queries. Automatic database cleanup relies on MongoDB TTL indexes, which run periodically in the background and may purge expired records slightly after the exact expiration timestamp.
            </p>
            <p>
              <strong className="text-echo-text">Authentication:</strong> EchoRoom uses JSON Web Tokens (JWT) sent via Bearer headers and stored in your browser&apos;s <code className="px-1.5 py-0.5 rounded bg-echo-surface text-echo-text">localStorage</code> so your session persists across refreshes until you log out.
            </p>
          </CardContent>
        </Card>

        <Card padding="lg" className="space-y-3">
          <CardHeader className="mb-1">
            <div className="flex items-center gap-2">
              <Server className="w-4 h-4 text-echo-emerald shrink-0" aria-hidden="true" />
              <CardTitle>4. Third-Party Infrastructure &amp; Tracking</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-2.5 text-xs sm:text-sm text-echo-muted leading-relaxed">
            <p>EchoRoom relies on the following third-party hosting and infrastructure providers to operate:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong className="text-echo-text">MongoDB Atlas:</strong> Cloud database hosting for storing accounts, thoughts, rooms, and moderation records.</li>
              <li><strong className="text-echo-text">Render:</strong> Backend Node.js API and Socket.IO WebSocket hosting.</li>
              <li><strong className="text-echo-text">Vercel:</strong> Frontend React application hosting.</li>
            </ul>
            <p>
              These infrastructure providers may process standard operational data (such as IP addresses and HTTP request logs) to deliver and secure the service. EchoRoom does not use Google Analytics, advertising trackers, or generative AI services.
            </p>
          </CardContent>
        </Card>

        <Card padding="lg" className="space-y-3">
          <CardHeader className="mb-1">
            <div className="flex items-center gap-2">
              <Trash2 className="w-4 h-4 text-echo-amber shrink-0" aria-hidden="true" />
              <CardTitle>5. Retention &amp; Deletion</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-2.5 text-xs sm:text-sm text-echo-muted leading-relaxed">
            <p>
              You can currently edit or delete your own thoughts from the thought details page, delete your own comments, remove saved bookmarks, and set automatic expiration windows when publishing thoughts.
            </p>
            <p>
              Self-service full account deletion is not yet available in the current version of EchoRoom.
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-echo-muted">
        <Link to="/safety" className="text-echo-lavender hover:underline">
          Read Safety Guidelines →
        </Link>
        <Link to="/faq" className="text-echo-lavender hover:underline">
          View FAQ →
        </Link>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
