import { useEffect, useState } from 'react';
import { executeGraphQL } from '../graphql/schema';
import { useGraphQLQuery } from '../graphql/client';
import { CREATE_PROJECT_MUTATION, DELETE_PROJECT_MUTATION, PROJECTS_QUERY, UPDATE_PROJECT_MUTATION } from '../graphql/operations';
import type { Project } from '../data/types';
import { Button, Card, Field, PageHeader, TextareaField } from '../components/ui';
import { joinLines, splitLines } from '../lib/list';

type ProjectsResponse = { projects: Project[] };

type ProjectDraft = {
  name: string;
  summary: string;
  impact: string;
  stack: string[];
  url: string;
};

const emptyDraft: ProjectDraft = {
  name: '',
  summary: '',
  impact: '',
  stack: [],
  url: '',
};

export function ProjectsPage() {
  const { data } = useGraphQLQuery<ProjectsResponse>(PROJECTS_QUERY);
  const items = data?.projects ?? [];
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<ProjectDraft>(emptyDraft);

  useEffect(() => {
    if (editingId) {
      const selected = items.find((item) => item.id === editingId);
      if (selected) {
        setDraft({
          name: selected.name,
          summary: selected.summary,
          impact: selected.impact,
          stack: selected.stack,
          url: selected.url,
        });
      }
    }
  }, [editingId, items]);

  function startCreate() {
    setEditingId(null);
    setDraft(emptyDraft);
  }

  function startEdit(item: Project) {
    setEditingId(item.id);
    setDraft({
      name: item.name,
      summary: item.summary,
      impact: item.impact,
      stack: item.stack,
      url: item.url,
    });
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const input = { ...draft, stack: splitLines(joinLines(draft.stack)) };

    if (editingId) {
      await executeGraphQL(UPDATE_PROJECT_MUTATION, { id: editingId, input });
    } else {
      await executeGraphQL(CREATE_PROJECT_MUTATION, { input });
    }

    startCreate();
  }

  async function handleDelete(id: string) {
    await executeGraphQL(DELETE_PROJECT_MUTATION, { id });
    if (editingId === id) {
      startCreate();
    }
  }

  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="Selected work"
        title="Projects"
        description="Maintain projects with GraphQL CRUD and keep your strongest examples at the top."
        actions={<Button variant="secondary" onClick={startCreate}>New project</Button>}
      />

      <div className="grid grid--wide">
        <Card>
          <form className="form-grid" onSubmit={handleSubmit}>
            <Field label="Project name" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
            <TextareaField label="Summary" rows={5} value={draft.summary} onChange={(e) => setDraft({ ...draft, summary: e.target.value })} />
            <Field label="Impact" value={draft.impact} onChange={(e) => setDraft({ ...draft, impact: e.target.value })} />
            <Field label="URL" type="url" value={draft.url} onChange={(e) => setDraft({ ...draft, url: e.target.value })} />
            <TextareaField
              label="Stack"
              rows={5}
              value={joinLines(draft.stack)}
              onChange={(e) => setDraft({ ...draft, stack: splitLines(e.target.value) })}
              hint="One technology per line."
            />

            <div className="form-actions">
              <Button type="submit">{editingId ? 'Update project' : 'Create project'}</Button>
              <Button type="button" variant="ghost" onClick={startCreate}>Clear</Button>
            </div>
          </form>
        </Card>

        <div className="stack-list">
          {items.map((item) => (
            <Card key={item.id} className={editingId === item.id ? 'card--highlight' : ''}>
              <div className="panel-head">
                <div>
                  <p className="eyebrow">Project</p>
                  <h2>{item.name}</h2>
                  <p className="muted">{item.impact}</p>
                </div>
                <div className="inline-actions">
                  <Button variant="secondary" onClick={() => startEdit(item)}>Edit</Button>
                  <Button variant="ghost" onClick={() => handleDelete(item.id)}>Delete</Button>
                </div>
              </div>

              <p className="panel-copy">{item.summary}</p>
              <div className="chips">
                {item.stack.map((tech) => (
                  <span className="chip" key={tech}>{tech}</span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
