export interface SanitizedEnquiryRecord {
  referenceId: string;
  idempotencyKey: string;
  locale: string;
  teamSize: string;
  workflowNeed: string;
  messageLength: number;
  receivedAtUtc: string;
}

export interface AnalyticsCounterSnapshot {
  pageViewCount: number;
  generateLeadCount: number;
  lastEventAtUtc: string | null;
}

const MAX_RECORDS = 50;
const enquiryByIdempotency = new Map<string, SanitizedEnquiryRecord>();
const analyticsState: AnalyticsCounterSnapshot = {
  pageViewCount: 0,
  generateLeadCount: 0,
  lastEventAtUtc: null,
};

export function recordDemoEnquiry(input: Omit<SanitizedEnquiryRecord, "referenceId" | "receivedAtUtc">): {
  record: SanitizedEnquiryRecord;
  duplicatePrevented: boolean;
} {
  const existing = enquiryByIdempotency.get(input.idempotencyKey);
  if (existing) {
    return { record: existing, duplicatePrevented: true };
  }
  if (enquiryByIdempotency.size >= MAX_RECORDS) {
    const oldestKey = enquiryByIdempotency.keys().next().value;
    if (oldestKey) enquiryByIdempotency.delete(oldestKey);
  }
  const record: SanitizedEnquiryRecord = {
    ...input,
    referenceId: `FP-DEMO-${Date.now().toString(36).toUpperCase()}`,
    receivedAtUtc: new Date().toISOString(),
  };
  enquiryByIdempotency.set(input.idempotencyKey, record);
  return { record, duplicatePrevented: false };
}

export function listDemoEnquirySummaries(): SanitizedEnquiryRecord[] {
  return [...enquiryByIdempotency.values()];
}

export function recordAnalyticsDemoEvent(event: "page_view" | "generate_lead"): AnalyticsCounterSnapshot {
  if (event === "page_view") analyticsState.pageViewCount += 1;
  if (event === "generate_lead") analyticsState.generateLeadCount += 1;
  analyticsState.lastEventAtUtc = new Date().toISOString();
  return { ...analyticsState };
}

export function getAnalyticsDemoSnapshot(): AnalyticsCounterSnapshot {
  return { ...analyticsState };
}

export function resetVolatileDemoStores(): void {
  enquiryByIdempotency.clear();
  analyticsState.pageViewCount = 0;
  analyticsState.generateLeadCount = 0;
  analyticsState.lastEventAtUtc = null;
}
