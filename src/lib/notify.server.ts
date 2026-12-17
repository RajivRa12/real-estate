type OwnerNotification = {
  subject: string;
  text: string;
  replyTo?: string;
};

type NotifyOptions = {
  idempotencyKey?: string;
};

/** Logs owner notifications when no external email provider is configured. */
export async function notifyOwner(
  payload: OwnerNotification,
  options?: NotifyOptions,
): Promise<{ sent: boolean; idempotencyKey?: string }> {
  console.info("owner notification queued", {
    subject: payload.subject,
    replyTo: payload.replyTo,
    ...(options?.idempotencyKey ? { idempotencyKey: options.idempotencyKey } : {}),
  });
  return {
    sent: false,
    ...(options?.idempotencyKey ? { idempotencyKey: options.idempotencyKey } : {}),
  };
}
