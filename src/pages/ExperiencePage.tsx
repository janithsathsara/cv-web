import { useEffect, useState } from 'react';
import { executeGraphQL } from '../graphql/schema';
import { useGraphQLQuery } from '../graphql/client';
import { CREATE_EXPERIENCE_MUTATION, DELETE_EXPERIENCE_MUTATION, EXPERIENCE_QUERY, UPDATE_EXPERIENCE_MUTATION } from '../graphql/operations';
import type { Experience } from '../data/types';
import { Button, Card, Field, PageHeader, TextareaField } from '../components/ui';
import { joinLines, splitLines } from '../lib/list';

type ExperienceResponse = { experiences: Experience[] };

type ExperienceDraft = {
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  achievements: string[];
};

const emptyDraft: ExperienceDraft = {
  role: '',
  company: '',
  location: '',
  period: '',
  summary: '',
  achievements: [],
};

export function ExperiencePage() {
  const { data } = useGraphQLQuery<ExperienceResponse>(EXPERIENCE_QUERY);
  const items = data?.experiences ?? [];
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<ExperienceDraft>(emptyDraft);

  useEffect(() => {
    if (editingId) {
      const selected = items.find((item) => item.id === editingId);
      if (selected) {
        setDraft({
          role: selected.role,
          company: selected.company,
          location: selected.location,
          period: selected.period,
          summary: selected.summary,
          achievements: selected.achievements,
        });
      }
    }
  }, [editingId, items]);

  function startCreate() {
    setEditingId(null);
    setDraft(emptyDraft);
  }

  function startEdit(item: Experience) {
    setEditingId(item.id);
    setDraft({
      role: item.role,
      company: item.company,
      location: item.location,
      period: item.period,
      summary: item.summary,
      achievements: item.achievements,
    });
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const input = { ...draft, achievements: splitLines(joinLines(draft.achievements)) };

    if (editingId) {
      await executeGraphQL(UPDATE_EXPERIENCE_MUTATION, { id: editingId, input });
    } else {
      await executeGraphQL(CREATE_EXPERIENCE_MUTATION, { input });
    }

    startCreate();
  }

  async function handleDelete(id: string) {
    await executeGraphQL(DELETE_EXPERIENCE_MUTATION, { id });
    if (editingId === id) {
      startCreate();
    }
  }

  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="Career"
        title="Experience"
        description="Create, edit, and remove roles with GraphQL mutations."
        actions={<Button variant="secondary" onClick={startCreate}>New role</Button>}
      />

      <div className="grid grid--wide">
        <Card>
          <form className="form-grid" onSubmit={handleSubmit}>
            <div className="grid grid--two">
              <Field label="Role" value={draft.role} onChange={(e) => setDraft({ ...draft, role: e.target.value })} />
              <Field label="Company" value={draft.company} onChange={(e) => setDraft({ ...draft, company: e.target.value })} />
            </div>
            <div className="grid grid--two">
              <Field label="Location" value={draft.location} onChange={(e) => setDraft({ ...draft, location: e.target.value })} />
              <Field label="Period" value={draft.period} onChange={(e) => setDraft({ ...draft, period: e.target.value })} />
            </div>
            <TextareaField label="Summary" rows={5} value={draft.summary} onChange={(e) => setDraft({ ...draft, summary: e.target.value })} />
            <TextareaField
              label="Achievements"
              rows={6}
              value={joinLines(draft.achievements)}
              onChange={(e) => setDraft({ ...draft, achievements: splitLines(e.target.value) })}
              hint="One bullet per line."
            />

            <div className="form-actions">
              <Button type="submit">{editingId ? 'Update role' : 'Create role'}</Button>
              <Button type="button" variant="ghost" onClick={startCreate}>Clear</Button>
            </div>
          </form>
        </Card>

        <div className="stack-list">
          {items.map((item) => (
            <Card key={item.id} className={editingId === item.id ? 'card--highlight' : ''}>
              <div className="panel-head">
                <div>
                  <p className="eyebrow">{item.period}</p>
                  <h2>{item.role}</h2>
                  <p className="muted">
                    {item.company} · {item.location}
                  </p>
                </div>
                <div className="inline-actions">
                  <Button variant="secondary" onClick={() => startEdit(item)}>Edit</Button>
                  <Button variant="ghost" onClick={() => handleDelete(item.id)}>Delete</Button>
                </div>
              </div>
              <p className="panel-copy">{item.summary}</p>
              <ul className="bullet-list">
                {item.achievements.map((achievement) => (
                  <li key={achievement}>{achievement}</li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
