'use client';

import { Mail, Plus, Send, Users } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';

type TeamMember = {
  id: number;
  name: string;
  email: string;
  role: 'Recruiter' | 'HR' | 'Administrator' | 'Founder';
};

type PendingInvitation = Omit<TeamMember, 'id'> & { id: number };

const initialTeamMembers: TeamMember[] = [
  { id: 1, name: 'Sarah Chen', email: 'sarah@technova.com', role: 'HR' },
  { id: 2, name: 'Marcus Reed', email: 'marcus@technova.com', role: 'Recruiter' },
  { id: 3, name: 'Olivia Bennett', email: 'olivia@technova.com', role: 'Administrator' },
];

const roleStyles: Record<TeamMember['role'], string> = {
  Recruiter: 'bg-cyan-950/60 text-cyan-300 ring-cyan-800/70',
  HR: 'bg-blue-950/60 text-blue-300 ring-blue-800/70',
  Administrator: 'bg-violet-950/60 text-violet-300 ring-violet-800/70',
  Founder: 'bg-amber-950/60 text-amber-300 ring-amber-800/70',
};

export function TeamManagement() {
  const [members, setMembers] = useState(initialTeamMembers);
  const [pendingInvitations, setPendingInvitations] = useState<PendingInvitation[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<TeamMember['role']>('Recruiter');

  const sendInvitation = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedEmail) {
      return;
    }

    setPendingInvitations((currentInvitations) => [
      ...currentInvitations,
      { id: Date.now(), name: trimmedName, email: trimmedEmail, role },
    ]);
    setName('');
    setEmail('');
    setRole('Recruiter');
    setIsDialogOpen(false);
  };

  return (
    <>
      <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-[#dfe6ef] bg-white p-5 shadow-[0_1px_0_rgba(15,23,42,0.02)] sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-[#0f172a]">
        <div className="flex items-start gap-3">
          <div className="grid size-10 place-items-center rounded-xl bg-cyan-950/60 text-cyan-300 ring-1 ring-cyan-800/70">
            <Users className="size-5" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">Hiring team</h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Invite colleagues to help manage jobs, candidates, and hiring decisions.</p>
          </div>
        </div>
        <Button onClick={() => setIsDialogOpen(true)} className="gap-2 bg-[#1f4fe9] text-white hover:bg-[#1c45d6]">
          <Plus className="size-4" /> Invite team member
        </Button>
      </div>

      <section className="overflow-hidden rounded-2xl border border-[#dfe6ef] bg-white shadow-[0_1px_0_rgba(15,23,42,0.02)] dark:border-slate-800 dark:bg-[#0f172a]">
        <div className="border-b border-[#edf1f5] px-5 py-4 dark:border-slate-800">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">Members</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{members.length} people have access to TechNova&apos;s hiring workspace.</p>
        </div>
        <div className="divide-y divide-[#edf1f5] dark:divide-slate-800">
          {members.map((member) => (
            <div key={member.id} className="flex items-center justify-between gap-4 px-5 py-4">
              <div className="flex min-w-0 items-center gap-3">
                <div className="grid size-10 shrink-0 place-items-center rounded-full bg-slate-100 text-sm font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  {member.name.split(' ').map((part) => part[0]).join('').slice(0, 2)}
                </div>
                <div className="min-w-0">
                  <div className="truncate font-medium text-slate-900 dark:text-white">{member.name}</div>
                  <div className="mt-1 flex items-center gap-1.5 truncate text-sm text-slate-500 dark:text-slate-400"><Mail className="size-3.5 shrink-0" />{member.email}</div>
                </div>
              </div>
              <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ${roleStyles[member.role]}`}>{member.role}</span>
            </div>
          ))}
        </div>
      </section>

      {pendingInvitations.length > 0 ? (
        <section className="mt-6 overflow-hidden rounded-2xl border border-[#dfe6ef] bg-white shadow-[0_1px_0_rgba(15,23,42,0.02)] dark:border-slate-800 dark:bg-[#0f172a]">
          <div className="border-b border-[#edf1f5] px-5 py-4 dark:border-slate-800">
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">Pending invitations</h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Invited teammates can create their password from the link sent to their email.</p>
          </div>
          <div className="divide-y divide-[#edf1f5] dark:divide-slate-800">
            {pendingInvitations.map((invitation) => (
              <div key={invitation.id} className="flex items-center justify-between gap-4 px-5 py-4">
                <div className="min-w-0">
                  <div className="truncate font-medium text-slate-900 dark:text-white">{invitation.name}</div>
                  <div className="mt-1 flex items-center gap-1.5 truncate text-sm text-slate-500 dark:text-slate-400"><Mail className="size-3.5 shrink-0" />{invitation.email}</div>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <span className={`hidden rounded-full px-2.5 py-1 text-xs font-medium ring-1 sm:inline ${roleStyles[invitation.role]}`}>{invitation.role}</span>
                  <span className="rounded-full bg-amber-950/60 px-2.5 py-1 text-xs font-medium text-amber-300 ring-1 ring-amber-800/70">Invite sent</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="border border-slate-200 bg-white text-slate-900 dark:border-slate-800 dark:bg-[#0f172a] dark:text-white">
          <DialogHeader>
            <DialogTitle>Invite team member</DialogTitle>
            <DialogDescription>We&apos;ll send an email invitation with a link for them to create their password and join TechNova.</DialogDescription>
          </DialogHeader>
          <form onSubmit={sendInvitation} className="space-y-4">
            <label className="block space-y-2 text-sm font-medium">Full name
              <Input autoFocus value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Jordan Lee" required className="border-slate-300 bg-white text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white" />
            </label>
            <label className="block space-y-2 text-sm font-medium">Work email
              <Input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="jordan@company.com" required className="border-slate-300 bg-white text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white" />
            </label>
            <label className="block space-y-2 text-sm font-medium">Role
              <select value={role} onChange={(event) => setRole(event.target.value as TeamMember['role'])} className="h-9 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none focus:border-[#1f4fe9] dark:border-slate-700 dark:bg-slate-950 dark:text-white">
                <option>Recruiter</option>
                <option>HR</option>
                <option>Administrator</option>
                <option>Founder</option>
              </select>
            </label>
            <DialogFooter className="mt-6">
              <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
              <Button type="submit" className="gap-2 bg-[#1f4fe9] text-white hover:bg-[#1c45d6]"><Send className="size-4" /> Send invitation</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}