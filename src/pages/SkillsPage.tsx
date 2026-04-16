import { useEffect, useState } from 'react';
import { executeGraphQL } from '../graphql/schema';
import { useGraphQLQuery } from '../graphql/client';
import {
  CREATE_CERTIFICATION_MUTATION,
  CREATE_SKILL_GROUP_MUTATION,
  DELETE_CERTIFICATION_MUTATION,
  DELETE_SKILL_GROUP_MUTATION,
  SKILLS_QUERY,
  UPDATE_CERTIFICATION_MUTATION,
  UPDATE_SKILL_GROUP_MUTATION,
} from '../graphql/operations';
import type { Certification, SkillGroup } from '../data/types';
import { Button, Card, Field, PageHeader, SubsectionTitle, TextareaField } from '../components/ui';
import { joinLines, splitLines } from '../lib/list';

type SkillsResponse = {
  skillGroups: SkillGroup[];
  certifications: Certification[];
};

type SkillDraft = { title: string; items: string[] };
type CertDraft = { name: string; issuer: string; period: string; note: string };

const emptySkill: SkillDraft = { title: '', items: [] };
const emptyCert: CertDraft = { name: '', issuer: '', period: '', note: '' };

export function SkillsPage() {
  const { data } = useGraphQLQuery<SkillsResponse>(SKILLS_QUERY);
  const skillGroups = data?.skillGroups ?? [];
  const certifications = data?.certifications ?? [];

  const [editingSkillId, setEditingSkillId] = useState<string | null>(null);
  const [skillDraft, setSkillDraft] = useState<SkillDraft>(emptySkill);
  const [editingCertId, setEditingCertId] = useState<string | null>(null);
  const [certDraft, setCertDraft] = useState<CertDraft>(emptyCert);

  useEffect(() => {
    if (editingSkillId) {
      const selected = skillGroups.find((item) => item.id === editingSkillId);
      if (selected) {
        setSkillDraft({ title: selected.title, items: selected.items });
      }
    }
  }, [editingSkillId, skillGroups]);

  useEffect(() => {
    if (editingCertId) {
      const selected = certifications.find((item) => item.id === editingCertId);
      if (selected) {
        setCertDraft({
          name: selected.name,
          issuer: selected.issuer,
          period: selected.period,
          note: selected.note,
        });
      }
    }
  }, [editingCertId, certifications]);

  function startSkillCreate() {
    setEditingSkillId(null);
    setSkillDraft(emptySkill);
  }

  function startCertCreate() {
    setEditingCertId(null);
    setCertDraft(emptyCert);
  }

  async function submitSkill(event: React.FormEvent) {
    event.preventDefault();
    const input = { title: skillDraft.title, items: splitLines(joinLines(skillDraft.items)) };
    if (editingSkillId) {
      await executeGraphQL(UPDATE_SKILL_GROUP_MUTATION, { id: editingSkillId, input });
    } else {
      await executeGraphQL(CREATE_SKILL_GROUP_MUTATION, { input });
    }
    startSkillCreate();
  }

  async function submitCert(event: React.FormEvent) {
    event.preventDefault();
    if (editingCertId) {
      await executeGraphQL(UPDATE_CERTIFICATION_MUTATION, { id: editingCertId, input: certDraft });
    } else {
      await executeGraphQL(CREATE_CERTIFICATION_MUTATION, { input: certDraft });
    }
    startCertCreate();
  }

  async function deleteSkill(id: string) {
    await executeGraphQL(DELETE_SKILL_GROUP_MUTATION, { id });
    if (editingSkillId === id) startSkillCreate();
  }

  async function deleteCert(id: string) {
    await executeGraphQL(DELETE_CERTIFICATION_MUTATION, { id });
    if (editingCertId === id) startCertCreate();
  }

  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="Toolkit"
        title="Skills & Certifications"
        description="Two CRUD sections in one page: skill groups and certifications."
      />

      <div className="grid grid--two-col">
        <Card>
          <SubsectionTitle title="Skill groups" description="Organize your stack by category." />
          <form className="form-grid" onSubmit={submitSkill}>
            <Field label="Group title" value={skillDraft.title} onChange={(e) => setSkillDraft({ ...skillDraft, title: e.target.value })} />
            <TextareaField
              label="Items"
              rows={6}
              value={joinLines(skillDraft.items)}
              onChange={(e) => setSkillDraft({ ...skillDraft, items: splitLines(e.target.value) })}
              hint="One item per line."
            />
            <div className="form-actions">
              <Button type="submit">{editingSkillId ? 'Update group' : 'Create group'}</Button>
              <Button type="button" variant="ghost" onClick={startSkillCreate}>Clear</Button>
            </div>
          </form>

          <div className="stack-list stack-list--compact">
            {skillGroups.map((group) => (
              <article className="list-card" key={group.id}>
                <div className="panel-head">
                  <div>
                    <h3>{group.title}</h3>
                  </div>
                  <div className="inline-actions">
                    <Button variant="secondary" onClick={() => { setEditingSkillId(group.id); setSkillDraft({ title: group.title, items: group.items }); }}>Edit</Button>
                    <Button variant="ghost" onClick={() => deleteSkill(group.id)}>Delete</Button>
                  </div>
                </div>
                <div className="chips">
                  {group.items.map((item) => <span className="chip" key={item}>{item}</span>)}
                </div>
              </article>
            ))}
          </div>
        </Card>

        <Card>
          <SubsectionTitle title="Certifications" description="Add credentials and keep them current." />
          <form className="form-grid" onSubmit={submitCert}>
            <Field label="Certificate" value={certDraft.name} onChange={(e) => setCertDraft({ ...certDraft, name: e.target.value })} />
            <div className="grid grid--two">
              <Field label="Issuer" value={certDraft.issuer} onChange={(e) => setCertDraft({ ...certDraft, issuer: e.target.value })} />
              <Field label="Period" value={certDraft.period} onChange={(e) => setCertDraft({ ...certDraft, period: e.target.value })} />
            </div>
            <TextareaField label="Note" rows={5} value={certDraft.note} onChange={(e) => setCertDraft({ ...certDraft, note: e.target.value })} />
            <div className="form-actions">
              <Button type="submit">{editingCertId ? 'Update cert' : 'Create cert'}</Button>
              <Button type="button" variant="ghost" onClick={startCertCreate}>Clear</Button>
            </div>
          </form>

          <div className="stack-list stack-list--compact">
            {certifications.map((cert) => (
              <article className="list-card" key={cert.id}>
                <div className="panel-head">
                  <div>
                    <p className="eyebrow">{cert.period}</p>
                    <h3>{cert.name}</h3>
                    <p className="muted">{cert.issuer}</p>
                  </div>
                  <div className="inline-actions">
                    <Button variant="secondary" onClick={() => { setEditingCertId(cert.id); setCertDraft({ name: cert.name, issuer: cert.issuer, period: cert.period, note: cert.note }); }}>Edit</Button>
                    <Button variant="ghost" onClick={() => deleteCert(cert.id)}>Delete</Button>
                  </div>
                </div>
                <p className="panel-copy">{cert.note}</p>
              </article>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
