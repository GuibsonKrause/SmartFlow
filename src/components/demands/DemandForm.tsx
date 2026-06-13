import { useMemo, useState } from 'react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import {
  AREA_OPTIONS,
  PRIORITY_OPTIONS,
  STATUS_OPTIONS,
} from '../../types/Demand';
import { suggestPriority } from '../../utils/suggestPriority';
import type {
  DemandFormValues,
  PrioritySuggestion,
} from '../../types/Demand';

interface DemandFormProps {
  onSubmit: (values: DemandFormValues) => void;
}

type FormErrors = Partial<Record<keyof DemandFormValues, string>>;

const initialValues: DemandFormValues = {
  title: '',
  description: '',
  area: 'Atendimento',
  requester: '',
  status: 'Aberta',
  priority: 'Baixa',
};

export function DemandForm({ onSubmit }: DemandFormProps) {
  const [values, setValues] = useState<DemandFormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof DemandFormValues, boolean>>>({});
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [suggestion, setSuggestion] = useState<PrioritySuggestion | null>(null);

  const areaOptions = useMemo(
    () => AREA_OPTIONS.map((area) => ({ label: area, value: area })),
    [],
  );
  const statusOptions = useMemo(
    () => STATUS_OPTIONS.map((status) => ({ label: status, value: status })),
    [],
  );
  const priorityOptions = useMemo(
    () => PRIORITY_OPTIONS.map((priority) => ({ label: priority, value: priority })),
    [],
  );

  function validate(nextValues: DemandFormValues) {
    const nextErrors: FormErrors = {};

    if (!nextValues.title.trim()) {
      nextErrors.title = 'Informe um título para a demanda.';
    }

    if (!nextValues.description.trim()) {
      nextErrors.description = 'Descreva o contexto da solicitação.';
    }

    if (!nextValues.requester.trim()) {
      nextErrors.requester = 'Informe o nome do solicitante.';
    }

    return nextErrors;
  }

  function updateField<Key extends keyof DemandFormValues>(
    field: Key,
    value: DemandFormValues[Key],
  ) {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);
    setErrors(validate(nextValues));
  }

  function handleBlur(field: keyof DemandFormValues) {
    setTouched((current) => ({ ...current, [field]: true }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);

    setTouched({
      title: true,
      description: true,
      requester: true,
      area: true,
      status: true,
      priority: true,
    });
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    onSubmit(values);
    setValues(initialValues);
    setErrors({});
    setTouched({});
    setSuggestion(null);
  }

  function handleSuggestPriority() {
    setIsSuggesting(true);

    window.setTimeout(() => {
      const nextSuggestion = suggestPriority(values.title, values.description);
      setSuggestion(nextSuggestion);
      updateField('priority', nextSuggestion.priority);
      setIsSuggesting(false);
    }, 850);
  }

  return (
    <section id="nova-demanda" className="form-section">
      <div className="section-heading">
        <div>
          <p className="section-heading__eyebrow">Cadastro inteligente</p>
          <h2>Registre solicitações com apoio de priorização automatizada</h2>
        </div>
      </div>

      <form className="demand-form" onSubmit={handleSubmit}>
        <div className="demand-form__grid">
          <Input
            label="Título da demanda"
            name="title"
            placeholder="Ex.: Cliente sem acesso ao portal"
            value={values.title}
            onChange={(event) => updateField('title', event.target.value)}
            onBlur={() => handleBlur('title')}
            error={touched.title ? errors.title : undefined}
          />

          <Input
            label="Nome do solicitante"
            name="requester"
            placeholder="Ex.: Maria Silva"
            value={values.requester}
            onChange={(event) => updateField('requester', event.target.value)}
            onBlur={() => handleBlur('requester')}
            error={touched.requester ? errors.requester : undefined}
          />

          <label className="ui-field ui-field--full" htmlFor="description">
            <span className="ui-field__label">Descrição</span>
            <textarea
              id="description"
              className={`ui-textarea ${touched.description && errors.description ? 'ui-input--error' : ''}`.trim()}
              placeholder="Explique impacto, contexto e urgência da demanda"
              value={values.description}
              onChange={(event) => updateField('description', event.target.value)}
              onBlur={() => handleBlur('description')}
              rows={5}
            />
            {touched.description && errors.description ? (
              <span className="ui-field__error">{errors.description}</span>
            ) : (
              <span className="ui-field__hint">
                Quanto mais contexto no texto, melhor a sugestão da IA simulada.
              </span>
            )}
          </label>

          <Select
            label="Área"
            name="area"
            value={values.area}
            onChange={(event) =>
              updateField('area', event.target.value as DemandFormValues['area'])
            }
            options={areaOptions}
          />

          <Select
            label="Status"
            name="status"
            value={values.status}
            onChange={(event) =>
              updateField('status', event.target.value as DemandFormValues['status'])
            }
            options={statusOptions}
          />

          <Select
            label="Prioridade"
            name="priority"
            value={values.priority}
            onChange={(event) =>
              updateField('priority', event.target.value as DemandFormValues['priority'])
            }
            options={priorityOptions}
          />
        </div>

        <div className="demand-form__actions">
          <Button
            type="button"
            variant="secondary"
            loading={isSuggesting}
            onClick={handleSuggestPriority}
            disabled={!values.title.trim() && !values.description.trim()}
          >
            Sugerir prioridade com IA
          </Button>
          <Button type="submit" variant="primary">
            Cadastrar demanda
          </Button>
        </div>

        {suggestion ? (
          <div className="ai-panel">
            <div className="ai-panel__header">
              <strong>Resultado da IA simulada</strong>
              <span>Nível de risco: {suggestion.riskLevel}</span>
            </div>
            <div className="ai-panel__grid">
              <div>
                <p className="ai-panel__label">Prioridade sugerida</p>
                <strong>{suggestion.priority}</strong>
              </div>
              <div>
                <p className="ai-panel__label">Justificativa</p>
                <span>{suggestion.reason}</span>
              </div>
              <div>
                <p className="ai-panel__label">Recomendação</p>
                <span>{suggestion.recommendation}</span>
              </div>
              <div>
                <p className="ai-panel__label">Palavras-chave</p>
                <span>
                  {suggestion.keywords.length > 0
                    ? suggestion.keywords.join(', ')
                    : 'Nenhuma palavra-chave crítica identificada'}
                </span>
              </div>
            </div>
          </div>
        ) : null}
      </form>
    </section>
  );
}

