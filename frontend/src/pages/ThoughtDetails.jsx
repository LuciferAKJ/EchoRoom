import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import PageMeta from '../components/common/PageMeta';
import {
  Heart,
  ArrowLeft,
  Send,
  Clock,
  AlertCircle,
  Bookmark,
  Trash2,
  Flag,
  X,
  CheckCircle,
  Pencil,
} from 'lucide-react';
import { EMOTIONS, getEmotionStyle, formatRelativeTime } from '../utils/emotionTheme';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import api from '../api/client';

export const ThoughtDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, identity, isAuthenticated } = useAuth();
  const toast = useToast();

  const [thought, setThought] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  // Edit / Delete Thought State (Author only)
  const [isEditingThought, setIsEditingThought] = useState(false);
  const [editContent, setEditContent] = useState('');
  const [editEmotion, setEditEmotion] = useState('Hopeful');
  const [savingEdit, setSavingEdit] = useState(false);
  const [editError, setEditError] = useState('');
  const [confirmDeleteThought, setConfirmDeleteThought] = useState(false);
  const [deletingThought, setDeletingThought] = useState(false);

  // Empathy State
  const [empathyCounts, setEmpathyCounts] = useState({
    understand: 0,
    notAlone: 0,
    support: 0,
    relate: 0,
    thanks: 0,
    total: 0,
  });
  const [userReactions, setUserReactions] = useState([]);
  const [reacting, setReacting] = useState(false);

  // Bookmark State
  const [isSaved, setIsSaved] = useState(false);
  const [savingBookmark, setSavingBookmark] = useState(false);

  // Comments State
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);
  const [commentError, setCommentError] = useState('');
  const [confirmDeleteCommentId, setConfirmDeleteCommentId] = useState(null);
  const [deletingCommentId, setDeletingCommentId] = useState(null);

  // Report Modal State
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportReason, setReportReason] = useState('inappropriate');
  const [reportDetails, setReportDetails] = useState('');
  const [reporting, setReporting] = useState(false);
  const [reportSuccess, setReportSuccess] = useState('');
  const [reportError, setReportError] = useState('');

  const handleReportThought = async (e) => {
    e.preventDefault();
    if (reporting) return;
    setReportError('');
    if (!isAuthenticated) {
      toast.info('Please log in to report content.');
      return;
    }
    setReporting(true);
    try {
      const res = await api.post('/reports', {
        targetModel: 'Thought',
        targetId: id,
        reason: reportReason,
        details: reportDetails,
      });
      if (res.data.success) {
        setReportSuccess('Thank you. This thought has been submitted to the moderation team.');
        toast.success('Report submitted for moderation review.');
        setTimeout(() => {
          setReportModalOpen(false);
          setReportSuccess('');
          setReportDetails('');
        }, 2000);
      }
    } catch (err) {
      setReportError(err.response?.data?.message || 'Failed to submit report.');
    } finally {
      setReporting(false);
    }
  };

  const empathyConfig = [
    { key: 'understand', label: 'I understand', countKey: 'understand' },
    { key: 'not_alone', label: "You're not alone", countKey: 'notAlone' },
    { key: 'support', label: 'Sending support', countKey: 'support' },
    { key: 'relate', label: 'I relate to this', countKey: 'relate' },
    { key: 'thanks', label: 'Thank you for sharing', countKey: 'thanks' },
  ];

  // Fetch Thought, Empathy, Bookmark status, and Comments
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setErrorMsg('');
      try {
        const thoughtRes = await api.get(`/thoughts/${id}`);
        if (thoughtRes.data.success) {
          const t = thoughtRes.data.data;
          setThought(t);
          if (t.empathyCounts) {
            setEmpathyCounts(t.empathyCounts);
          }
        }

        // Fetch user reactions breakdown
        try {
          const empRes = await api.get(`/thoughts/${id}/empathy`);
          if (empRes.data.success) {
            setUserReactions(empRes.data.userReactions || []);
            if (empRes.data.empathyCounts) {
              setEmpathyCounts(empRes.data.empathyCounts);
            }
          }
        } catch (e) {
          // Guest mode fallback
        }

        // Check if saved (if authenticated)
        if (isAuthenticated) {
          try {
            const savedRes = await api.get(`/thoughts/${id}/is-saved`);
            if (savedRes.data.success) {
              setIsSaved(savedRes.data.isSaved);
            }
          } catch (_err) {
            // Non-critical check for guest/initial load
          }
        }

        // Fetch comments
        const commentsRes = await api.get(`/thoughts/${id}/comments`);
        if (commentsRes.data.success) {
          setComments(commentsRes.data.data || []);
        }
      } catch (err) {
        setErrorMsg(err.response?.data?.message || 'Thought not found or has expired.');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchData();
    }
  }, [id, isAuthenticated]);

  // Handle Empathy Reaction Toggle
  const handleToggleEmpathy = async (reactionType) => {
    if (!isAuthenticated) {
      toast.info('Please log in or create an anonymous identity to send empathy.');
      return;
    }
    if (reacting) return;

    setReacting(true);
    try {
      const res = await api.post(`/thoughts/${id}/empathy`, { reactionType });
      if (res.data.success) {
        setEmpathyCounts(res.data.empathyCounts);
        if (res.data.action === 'added') {
          setUserReactions((prev) => [...prev, reactionType]);
        } else {
          setUserReactions((prev) => prev.filter((r) => r !== reactionType));
        }
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update empathy response.');
    } finally {
      setReacting(false);
    }
  };

  // Handle Bookmark Toggle
  const handleToggleBookmark = async () => {
    if (!isAuthenticated) {
      toast.info('Please log in to save thoughts to your personal bookmarks.');
      return;
    }
    if (savingBookmark) return;

    setSavingBookmark(true);
    try {
      const res = await api.post(`/thoughts/${id}/save`);
      if (res.data.success) {
        setIsSaved(res.data.isSaved);
        toast.success(res.data.isSaved ? 'Thought saved to your bookmarks.' : 'Removed from bookmarks.');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update bookmark.');
    } finally {
      setSavingBookmark(false);
    }
  };

  // Handle Edit Thought
  const startEditingThought = () => {
    setEditContent(thought?.content || '');
    setEditEmotion(thought?.emotion || 'Hopeful');
    setEditError('');
    setIsEditingThought(true);
  };

  const handleSaveThoughtEdit = async (e) => {
    e.preventDefault();
    if (savingEdit) return;
    setEditError('');

    if (!editContent.trim() || editContent.trim().length < 3) {
      setEditError('Thought must be at least 3 characters.');
      return;
    }
    if (editContent.trim().length > 2000) {
      setEditError('Thoughts are limited to 2000 characters.');
      return;
    }

    setSavingEdit(true);
    try {
      const res = await api.patch(`/thoughts/${id}`, {
        content: editContent.trim(),
        emotion: editEmotion,
      });
      if (res.data.success) {
        setThought((prev) => ({
          ...prev,
          content: res.data.data.content,
          emotion: res.data.data.emotion,
        }));
        setIsEditingThought(false);
        toast.success('Your thought has been updated.');
      }
    } catch (err) {
      setEditError(err.response?.data?.message || 'Failed to update thought.');
    } finally {
      setSavingEdit(false);
    }
  };

  // Handle Delete Thought
  const handleDeleteThought = async () => {
    if (deletingThought) return;
    setDeletingThought(true);
    try {
      const res = await api.delete(`/thoughts/${id}`);
      if (res.data.success) {
        toast.success('Your thought has been removed.');
        navigate('/feed');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete thought.');
      setDeletingThought(false);
    }
  };

  // Handle Add Comment
  const handleAddComment = async (e) => {
    e.preventDefault();
    if (submittingComment) return;
    setCommentError('');

    if (!commentText.trim()) return;

    if (!isAuthenticated) {
      setCommentError('Please log in to leave an anonymous response.');
      return;
    }

    setSubmittingComment(true);
    try {
      const res = await api.post(`/thoughts/${id}/comments`, {
        content: commentText.trim(),
      });
      if (res.data.success) {
        setComments((prev) => [...prev, res.data.data]);
        setCommentText('');
        setThought((prev) => ({
          ...prev,
          commentCount: (prev.commentCount || 0) + 1,
        }));
        toast.success('Your response has been posted.');
      }
    } catch (err) {
      setCommentError(err.response?.data?.message || 'Failed to submit response.');
    } finally {
      setSubmittingComment(false);
    }
  };

  // Handle Delete Comment
  const handleDeleteComment = async (commentId) => {
    if (deletingCommentId) return;
    setDeletingCommentId(commentId);
    try {
      const res = await api.delete(`/thoughts/${id}/comments/${commentId}`);
      if (res.data.success) {
        setComments((prev) => prev.filter((c) => c._id !== commentId));
        setThought((prev) => ({
          ...prev,
          commentCount: Math.max(0, (prev.commentCount || 1) - 1),
        }));
        setConfirmDeleteCommentId(null);
        toast.success('Response removed.');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to remove response.');
    } finally {
      setDeletingCommentId(null);
    }
  };

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto space-y-4 py-8 animate-pulse">
        <div className="h-4 w-28 bg-echo-surface rounded"></div>
        <Card padding="lg" className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-echo-surface"></div>
            <div className="space-y-2">
              <div className="h-3 w-32 bg-echo-surface rounded"></div>
              <div className="h-2 w-20 bg-echo-surface rounded"></div>
            </div>
          </div>
          <div className="h-24 bg-echo-surface/60 rounded"></div>
        </Card>
      </div>
    );
  }

  if (errorMsg || !thought) {
    return (
      <div className="max-w-md mx-auto py-16 text-center space-y-4">
        <AlertCircle className="w-10 h-10 mx-auto text-echo-rose" />
        <h2 className="text-xl font-serif font-bold text-echo-text">Thought Unavailable</h2>
        <p className="text-xs text-echo-muted">
          {errorMsg || 'This reflection is no longer wandering in the active stream.'}
        </p>
        <div className="pt-2">
          <Link to="/feed">
            <Button size="sm" icon={ArrowLeft}>
              Return to Feed
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const author = thought.authorIdentity || {};
  const pseudonym = author.pseudonym || 'Quiet Wanderer';
  const avatarColor = author.avatarColor || '#b4a0e5';
  const emotionStyle = getEmotionStyle(thought.emotion);
  const isThoughtAuthor = Boolean(
    identity?._id && (author._id === identity._id || thought.authorIdentity === identity._id)
  );

  return (
    <div className="max-w-2xl mx-auto space-y-6 py-2 min-w-0">
      <PageMeta
        title="Thought Discussion | EchoRoom"
        description="Read and respond with empathy to an anonymous thought on EchoRoom."
        noIndex
      />
      <Link
        to="/feed"
        className="inline-flex items-center gap-1.5 text-xs text-echo-muted hover:text-echo-text transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" /> Back to thought stream
      </Link>

      {/* Main Thought Card */}
      <Card padding="lg" className="space-y-5 shadow-elevated">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center text-echo-bg text-sm font-bold shrink-0"
              style={{ backgroundColor: avatarColor }}
              aria-hidden="true"
            >
              {pseudonym.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-echo-text truncate">{pseudonym}</p>
              <div className="flex flex-wrap items-center gap-2 text-[10px] text-echo-subtle">
                <span>Shared {formatRelativeTime(thought.createdAt)}</span>
                {thought.expirationSetting !== 'never' && (
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" aria-hidden="true" />
                    <span>Lifespan: {thought.expirationSetting}</span>
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <span
              className={`px-3 py-1 rounded-full text-xs font-medium border flex items-center gap-1.5 ${emotionStyle.badge}`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${emotionStyle.dot}`} aria-hidden="true"></span>
              {thought.emotion}
            </span>

            <button
              type="button"
              onClick={handleToggleBookmark}
              title={isSaved ? 'Remove bookmark' : 'Save bookmark'}
              aria-label={isSaved ? 'Remove bookmark' : 'Save bookmark'}
              aria-pressed={isSaved}
              className={`p-2 rounded-lg border transition-all ${
                isSaved
                  ? 'bg-echo-lavender/20 border-echo-lavender text-echo-lavender shadow-sm'
                  : 'bg-echo-surface border-echo-border text-echo-subtle hover:text-echo-text hover:border-echo-muted/50'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-echo-lavender' : ''}`} aria-hidden="true" />
            </button>

            {isThoughtAuthor && (
              <>
                <button
                  type="button"
                  onClick={startEditingThought}
                  title="Edit thought"
                  aria-label="Edit thought"
                  className="p-2 rounded-lg border bg-echo-surface border-echo-border text-echo-subtle hover:text-echo-lavender hover:border-echo-lavender/40 transition-all"
                >
                  <Pencil className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDeleteThought((prev) => !prev)}
                  title="Delete thought"
                  aria-label="Delete thought"
                  className="p-2 rounded-lg border bg-echo-surface border-echo-border text-echo-subtle hover:text-echo-rose hover:border-echo-rose/40 transition-all"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => {
                setReportError('');
                setReportModalOpen(true);
              }}
              title="Report inappropriate content"
              aria-label="Report inappropriate content"
              className="p-2 rounded-lg border bg-echo-surface border-echo-border text-echo-subtle hover:text-echo-rose hover:border-echo-rose/40 transition-all"
            >
              <Flag className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Inline Delete Thought Confirmation */}
        {confirmDeleteThought && (
          <div role="alert" className="p-3 rounded-lg bg-echo-rose/10 border border-echo-rose/30 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-echo-text">Remove this thought permanently?</span>
            <div className="flex items-center gap-2">
              <Button size="sm" variant="ghost" onClick={() => setConfirmDeleteThought(false)}>
                Cancel
              </Button>
              <Button size="sm" variant="danger" loading={deletingThought} onClick={handleDeleteThought}>
                Confirm Delete
              </Button>
            </div>
          </div>
        )}

        {/* Report Modal */}
        {reportModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <Card className="max-w-md w-full p-6 space-y-4 shadow-elevated border-echo-rose/40">
              <div className="flex items-center justify-between border-b border-echo-border/50 pb-3">
                <div className="flex items-center gap-2 text-echo-rose">
                  <Flag className="w-4 h-4" />
                  <h3 className="text-base font-semibold text-echo-text">Report Inappropriate Reflection</h3>
                </div>
                <button
                  onClick={() => setReportModalOpen(false)}
                  className="text-echo-subtle hover:text-echo-text p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {reportSuccess ? (
                <div className="p-4 rounded-lg bg-echo-emerald/15 border border-echo-emerald/30 flex items-center gap-2 text-xs text-echo-emerald">
                  <CheckCircle className="w-5 h-5 shrink-0" />
                  <span>{reportSuccess}</span>
                </div>
              ) : (
                <form onSubmit={handleReportThought} className="space-y-4">
                  {reportError && (
                    <div role="alert" className="p-2.5 rounded-lg bg-echo-rose/15 border border-echo-rose/30 text-xs text-echo-rose">
                      {reportError}
                    </div>
                  )}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium text-echo-muted uppercase tracking-wider">
                      Reason for Report
                    </label>
                    <select
                      value={reportReason}
                      onChange={(e) => setReportReason(e.target.value)}
                      className="w-full bg-echo-surface border border-echo-border rounded-lg px-3 py-2 text-echo-text text-sm focus:outline-none focus:border-echo-lavender"
                    >
                      <option value="inappropriate">Inappropriate / Obscene content</option>
                      <option value="harassment">Harassment or hostility</option>
                      <option value="hate_speech">Hate speech or discrimination</option>
                      <option value="spam">Spam or commercial promotion</option>
                      <option value="self_harm">Self-harm or crisis concern</option>
                      <option value="other">Other guideline violation</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium text-echo-muted uppercase tracking-wider">
                      Additional context (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={reportDetails}
                      onChange={(e) => setReportDetails(e.target.value)}
                      placeholder="Help our moderation team understand the issue..."
                      className="echo-input resize-none"
                    ></textarea>
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setReportModalOpen(false)}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      variant="danger"
                      size="sm"
                      loading={reporting}
                    >
                      Submit Report
                    </Button>
                  </div>
                </form>
              )}
            </Card>
          </div>
        )}

        {isEditingThought ? (
          <form onSubmit={handleSaveThoughtEdit} className="space-y-4 p-4 rounded-xl bg-echo-surface/70 border border-echo-border">
            {editError && (
              <div role="alert" className="p-2.5 rounded-lg bg-echo-rose/15 border border-echo-rose/30 text-xs text-echo-rose">
                {editError}
              </div>
            )}
            <div className="space-y-1.5">
              <label htmlFor="edit-thought-content" className="block text-xs font-medium text-echo-muted uppercase tracking-wider">
                Edit Your Thought
              </label>
              <textarea
                id="edit-thought-content"
                rows={4}
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                maxLength={2000}
                className="echo-input resize-none leading-relaxed"
                required
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {EMOTIONS.map((emo) => {
                const isSelected = editEmotion === emo;
                const style = getEmotionStyle(emo);
                return (
                  <button
                    key={emo}
                    type="button"
                    onClick={() => setEditEmotion(emo)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                      isSelected
                        ? `${style.badge} font-semibold ring-1 ring-echo-lavender/50`
                        : 'bg-echo-card border border-echo-border text-echo-muted hover:text-echo-text'
                    }`}
                  >
                    {emo}
                  </button>
                );
              })}
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="ghost" size="sm" onClick={() => setIsEditingThought(false)}>
                Cancel
              </Button>
              <Button type="submit" size="sm" loading={savingEdit}>
                Save Changes
              </Button>
            </div>
          </form>
        ) : (
          <p className="text-base sm:text-lg text-echo-text leading-relaxed font-serif italic py-2 whitespace-pre-wrap break-words">
            &ldquo;{thought.content}&rdquo;
          </p>
        )}

        {thought.topics && thought.topics.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {thought.topics.map((t) => (
              <span
                key={t}
                className="px-2.5 py-0.5 rounded text-xs bg-echo-surface border border-echo-border/60 text-echo-muted"
              >
                #{t}
              </span>
            ))}
          </div>
        )}

        {/* Empathy Response Bar */}
        <div className="pt-4 border-t border-echo-border/50 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="uppercase tracking-wider text-echo-subtle font-medium">
              Send Anonymous Empathy
            </span>
            <span className="text-echo-lavender font-semibold">
              {empathyCounts.total || 0} empathetic {empathyCounts.total === 1 ? 'touch' : 'touches'}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {empathyConfig.map((item) => {
              const hasReacted = userReactions.includes(item.key);
              const count = empathyCounts[item.countKey] || 0;
              return (
                <button
                  key={item.key}
                  onClick={() => handleToggleEmpathy(item.key)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all flex items-center gap-1.5 ${
                    hasReacted
                      ? 'bg-echo-lavender/20 border-echo-lavender text-echo-lavender shadow-sm ring-1 ring-echo-lavender/30'
                      : 'bg-echo-surface border-echo-border text-echo-muted hover:border-echo-lavender/60 hover:text-echo-text'
                  }`}
                >
                  <Heart className={`w-3.5 h-3.5 ${hasReacted ? 'fill-echo-lavender text-echo-lavender' : ''}`} />
                  <span>{item.label}</span>
                  {count > 0 && (
                    <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${hasReacted ? 'bg-echo-lavender/30 text-echo-text' : 'bg-echo-card text-echo-subtle'}`}>
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </Card>

      {/* Responses Section */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-echo-text tracking-tight flex items-center gap-2">
          <span>Warm Responses</span>
          <span className="px-2 py-0.5 rounded-full text-[11px] bg-echo-surface text-echo-subtle border border-echo-border">
            {comments.length}
          </span>
        </h3>

        {/* Add Comment Input */}
        <form onSubmit={handleAddComment} className="space-y-2">
          {commentError && (
            <p role="alert" className="text-xs text-echo-rose">{commentError}</p>
          )}
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              aria-label="Write a supportive anonymous response"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder={
                isAuthenticated
                  ? 'Write a supportive, kind anonymous response...'
                  : 'Log in to leave an anonymous response...'
              }
              disabled={!isAuthenticated || submittingComment}
              className="echo-input flex-1"
            />
            <Button
              type="submit"
              icon={Send}
              size="sm"
              disabled={!isAuthenticated || !commentText.trim()}
              loading={submittingComment}
              className="shrink-0"
            >
              Reply
            </Button>
          </div>
        </form>

        {/* Comments List */}
        {comments.length === 0 ? (
          <div className="p-6 text-center rounded-xl bg-echo-card/40 border border-echo-border/50 text-xs text-echo-subtle font-serif italic">
            No responses yet. Be the first gentle voice to answer this thought.
          </div>
        ) : (
          <div className="space-y-3 pt-1">
            {comments.map((comment) => {
              const cAuthor = comment.authorIdentity || {};
              const cPseudonym = cAuthor.pseudonym || 'Kind Stranger';
              const cAvatar = cAuthor.avatarColor || '#b4a0e5';
              const isMine =
                identity && cAuthor._id && identity._id === cAuthor._id;
              const isConfirmingDelete = confirmDeleteCommentId === comment._id;

              return (
                <Card key={comment._id} padding="sm" className="bg-echo-surface/60">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b border-echo-border/30">
                    <div className="flex items-center gap-2 min-w-0">
                      <div
                        className="w-5 h-5 rounded-full flex items-center justify-center text-echo-bg text-[10px] font-bold shrink-0"
                        style={{ backgroundColor: cAvatar }}
                        aria-hidden="true"
                      >
                        {cPseudonym.charAt(0).toUpperCase()}
                      </div>
                      <span className="text-xs font-medium text-echo-text truncate">
                        {cPseudonym}
                      </span>
                      <span className="text-[10px] text-echo-subtle whitespace-nowrap">
                        {formatRelativeTime(comment.createdAt)}
                      </span>
                    </div>

                    {(isMine || user?.role === 'admin') && (
                      isConfirmingDelete ? (
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteCommentId(null)}
                            className="text-[11px] text-echo-muted hover:text-echo-text px-1.5 py-0.5"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            disabled={deletingCommentId === comment._id}
                            onClick={() => handleDeleteComment(comment._id)}
                            className="text-[11px] text-echo-rose font-semibold hover:underline px-1.5 py-0.5"
                          >
                            {deletingCommentId === comment._id ? 'Removing...' : 'Confirm'}
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteCommentId(comment._id)}
                          title="Delete response"
                          aria-label="Delete response"
                          className="text-echo-subtle hover:text-echo-rose p-1 transition-colors shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      )
                    )}
                  </div>
                  <p className="text-xs text-echo-text/90 leading-relaxed pt-1.5 whitespace-pre-wrap break-words">
                    {comment.content}
                  </p>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default ThoughtDetails;
