import { useEffect, useMemo, useState } from 'react';
import { executeGraphQL } from '../graphql/schema';
import { useGraphQLQuery } from '../graphql/client';
import { PROFILE_QUERY, UPDATE_PROFILE_MUTATION } from '../graphql/operations';
import type { Profile } from '../data/types';
import { Button, Card, Field, PageHeader, TextareaField } from '../components/ui';
import { joinLines, splitLines } from '../lib/list';

type ProfileResponse = { profile: Profile };

type ProfileDraft = Omit<Profile, 'id'>;

const emptyDraft: ProfileDraft = {
  name: '',
  title: '',
  location: '',
  email: '',
  phone: '',
  website: '',
  linkedin: '',
  github: '',
  summary: '',
  highlights: [],
};

export function ProfilePage() {
  const { data } = useGraphQLQuery<ProfileResponse>(PROFILE_QUERY);
  const profile = data?.profile;
  const [draft, setDraft] = useState<ProfileDraft>(emptyDraft);
  const [status, setStatus] = useState<'idle' | 'saving' | 'saved'>('idle');

  useEffect(() => {
    if (profile) {
      setDraft({
        name: profile.name,
        title: profile.title,
        location: profile.location,
        email: profile.email,
        phone: profile.phone,
        website: profile.website,
        linkedin: profile.linkedin,
        github: profile.github,
        summary: profile.summary,
        highlights: profile.highlights,
      });
    }
  }, [profile]);

  const highlightText = useMemo(() => joinLines(draft.highlights), [draft.highlights]);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setStatus('saving');

    await executeGraphQL(UPDATE_PROFILE_MUTATION, {
      input: {
        ...draft,
        highlights: splitLines(highlightText),
      },
    });

    setStatus('saved');
    window.setTimeout(() => setStatus('idle'), 1400);
  }

  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="Identity"
        title="Profile"
        description="Edit the data that powers your CV header and contact links."
        actions={<span className="badge">{status === 'saved' ? 'Saved' : 'Live edit mode'}</span>}
      />

      <div className="grid grid--wide">
        <Card>
          <form className="form-grid" onSubmit={handleSubmit}>
            <div className="grid grid--two">
              <Field label="Name" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
              <Field label="Title" value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} />
            </div>

            <Field label="Location" value={draft.location} onChange={(e) => setDraft({ ...draft, location: e.target.value })} />
            <Field label="Email" type="email" value={draft.email} onChange={(e) => setDraft({ ...draft, email: e.target.value })} />
            <div className="grid grid--two">
              <Field label="Phone" value={draft.phone} onChange={(e) => setDraft({ ...draft, phone: e.target.value })} />
              <Field label="Website" type="url" value={draft.website} onChange={(e) => setDraft({ ...draft, website: e.target.value })} />
            </div>
            <div className="grid grid--two">
              <Field label="LinkedIn" type="url" value={draft.linkedin} onChange={(e) => setDraft({ ...draft, linkedin: e.target.value })} />
              <Field label="GitHub" type="url" value={draft.github} onChange={(e) => setDraft({ ...draft, github: e.target.value })} />
            </div>

            <TextareaField
              label="Summary"
              rows={6}
              value={draft.summary}
              onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
            />
            <TextareaField
              label="Highlights"
              rows={5}
              value={highlightText}
              onChange={(e) => setDraft({ ...draft, highlights: splitLines(e.target.value) })}
              hint="One highlight per line."
            />

            <div className="form-actions">
              <Button type="submit">Save profile</Button>
            </div>
          </form>
        </Card>

        <Card>
          <p className="eyebrow">Preview</p>
          <h2>{profile?.name}</h2>
          <p className="muted">{profile?.title}</p>
          <p className="panel-copy">{profile?.summary}</p>

          <div className="contact-stack">
            <a href={`mailto:${profile?.email}`}>{profile?.email}</a>
            <a href={profile?.website} target="_blank" rel="noreferrer">
              {profile?.website}
            </a>
            <a href={profile?.linkedin} target="_blank" rel="noreferrer">
              {profile?.linkedin}
            </a>
            <a href={profile?.github} target="_blank" rel="noreferrer">
              {profile?.github}
            </a>
          </div>

          <div className="chips">
            {profile?.highlights.map((item) => (
              <span className="chip" key={item}>
                {item}
              </span>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
