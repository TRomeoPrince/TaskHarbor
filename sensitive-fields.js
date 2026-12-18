const SENSITIVE_TASK_FIELD = /password|passphrase|secret|token|recovery[\s_-]*code|private[\s_-]*key|security[\s_-]*answer/i;
export function isSensitiveTaskFieldLabel(label) {
  return SENSITIVE_TASK_FIELD.test(String(label ?? ''));
}
export function redactTaskFields(fields) {
  if (!Array.isArray(fields)) return [];
  return fields.map(field => isSensitiveTaskFieldLabel(field?.label)
    ? { ...field, value: '[REDACTED — sensitive task fields are disabled]', copy: false }
    : field
  );
}
