"use client";

import Link from "next/link";
import { ArrowLeft, Trash2 } from "lucide-react";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import ApplicationStatusBadge from "@/components/applications/Applicationstatusbadge";
import ScoreBadge from "@/components/ScoreBadge";
import {
  createRecruiterCandidateNote,
  deleteRecruiterCandidateNote,
  getRecruiterCandidate,
  getRecruiterCandidateNotes,
} from "@/lib/recruiter-candidate";
import { CandidateDetails, CandidateNote } from "@/types/recruiter-candidate";
import { ApplicationStatus } from "@/types/application";

export default function RecruiterCandidateDetailPage() {
  const { id } = useParams<{ id: string }>();
  const candidateId = Number(id);
  const [data, setData] = useState<CandidateDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notes, setNotes] = useState<CandidateNote[]>([]);
  const [notesLoading, setNotesLoading] = useState(true);
  const [notesError, setNotesError] = useState<string | null>(null);
  const [noteText, setNoteText] = useState("");
  const [savingNote, setSavingNote] = useState(false);
  const [deletingNoteId, setDeletingNoteId] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      setError(null);
      setNotFound(false);
      if (!Number.isInteger(candidateId) || candidateId <= 0) {
        setNotFound(true);
        setLoading(false);
        return;
      }
      try {
        const result = await getRecruiterCandidate(candidateId);
        if (!cancelled) setData(result);
      } catch (err) {
        if (!cancelled) {
          const message = err instanceof Error ? err.message : "Could not load candidate";
          if (message.toLowerCase().includes("candidate not found")) setNotFound(true);
          else setError(message);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, [candidateId]);

  useEffect(() => {
    let cancelled = false;
    async function loadNotes() {
      setNotesLoading(true);
      setNotesError(null);
      try {
        const result = await getRecruiterCandidateNotes(candidateId);
        if (!cancelled) setNotes(result);
      } catch (err) {
        if (!cancelled) setNotesError(err instanceof Error ? err.message : "Could not load notes");
      } finally {
        if (!cancelled) setNotesLoading(false);
      }
    }
    if (Number.isInteger(candidateId) && candidateId > 0) void loadNotes();
    else setNotesLoading(false);
    return () => {
      cancelled = true;
    };
  }, [candidateId]);

  async function addNote() {
    const value = noteText.trim();
    if (!value || value.length > 2000) return;
    setSavingNote(true);
    setNotesError(null);
    try {
      const created = await createRecruiterCandidateNote(candidateId, value);
      setNotes((current) => [created, ...current]);
      setNoteText("");
    } catch (err) {
      setNotesError(err instanceof Error ? err.message : "Could not add note");
    } finally {
      setSavingNote(false);
    }
  }

  async function deleteNote(noteId: number) {
    setDeletingNoteId(noteId);
    setNotesError(null);
    try {
      await deleteRecruiterCandidateNote(candidateId, noteId);
      setNotes((current) => current.filter((note) => note.id !== noteId));
    } catch (err) {
      setNotesError(err instanceof Error ? err.message : "Could not delete note");
    } finally {
      setDeletingNoteId(null);
    }
  }

  return (
    <div className="mx-auto max-w-6xl space-y-4 p-6">
      <Link href="/recruiter/candidates" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-indigo-600">
        <ArrowLeft className="h-4 w-4" /> Back to Candidates
      </Link>

      {loading ? (
        <div className="rounded-2xl border border-slate-200 bg-white py-16 text-center text-sm text-slate-500 shadow-sm">Loading candidate…</div>
      ) : notFound ? (
        <div className="rounded-2xl border border-slate-200 bg-white py-16 text-center text-sm text-slate-500 shadow-sm">Candidate not found.</div>
      ) : error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
      ) : data ? (
        <>
          <div>
            <h1 className="text-xl font-semibold text-slate-900">{data.candidate.name}</h1>
            <p className="text-sm text-slate-500">{data.candidate.email}</p>
          </div>

          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 px-6 py-4">
              <h2 className="text-base font-semibold text-slate-900">Applications</h2>
            </div>
            {data.applications.length === 0 ? (
              <div className="py-16 text-center text-sm text-slate-500">No applications found.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[700px]">
                  <thead className="border-b border-slate-200 bg-slate-50">
                    <tr>
                      {["Job", "Status", "AI Score", "Applied", "Action"].map((label) => (
                        <th key={label} className="px-6 py-3 text-left text-sm font-medium text-slate-500">{label}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {data.applications.map((application) => (
                      <tr key={application.id} className="border-b border-slate-100 transition-colors hover:bg-slate-50">
                        <td className="px-6 py-4 text-sm font-medium text-slate-900">{application.job_title}</td>
                        <td className="px-6 py-3 text-sm"><ApplicationStatusBadge status={application.status as ApplicationStatus} /></td>
                        <td className="px-6 py-3 text-sm"><ScoreBadge score={application.ai_score} /></td>
                        <td className="px-6 py-3 text-sm text-slate-700">{new Date(application.applied_at).toLocaleDateString()}</td>
                        <td className="px-6 py-3 text-sm">
                          <Link href={`/recruiter/applications?jobId=${application.job_id}`} className="font-medium text-indigo-600 hover:text-indigo-700">
                            View applications
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-base font-semibold text-slate-900">Notes</h2>
            <div className="space-y-3">
              <textarea
                value={noteText}
                onChange={(event) => setNoteText(event.target.value)}
                maxLength={2000}
                rows={4}
                placeholder="Add a private note about this candidate…"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
              />
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400">{noteText.length}/2000</span>
                <button
                  type="button"
                  onClick={() => void addNote()}
                  disabled={!noteText.trim() || noteText.length > 2000 || savingNote}
                  className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {savingNote ? "Adding…" : "Add note"}
                </button>
              </div>
            </div>

            {notesError && <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{notesError}</div>}
            {notesLoading ? (
              <p className="mt-5 text-sm text-slate-500">Loading notes…</p>
            ) : notes.length === 0 ? (
              <p className="mt-5 text-sm text-slate-500">No notes yet.</p>
            ) : (
              <ul className="mt-5 divide-y divide-slate-100">
                {notes.map((note) => (
                  <li key={note.id} className="flex items-start justify-between gap-4 py-4 first:pt-0">
                    <div>
                      <p className="whitespace-pre-wrap text-sm text-slate-700">{note.note}</p>
                      <p className="mt-2 text-xs text-slate-400">{new Date(note.created_at).toLocaleString()}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void deleteNote(note.id)}
                      disabled={deletingNoteId === note.id}
                      className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-40"
                      aria-label="Delete note"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </>
      ) : null}
    </div>
  );
}
