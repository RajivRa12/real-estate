import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2, TriangleAlert } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  budgetOptions,
  enquirySchema,
  interestOptions,
  propertyTypeOptions,
  type EnquiryInput,
} from "@/lib/enquiry";
import { submitEnquiry } from "@/lib/enquiry.functions";
import { WhatsAppButton } from "./WhatsAppButton";

type Props = {
  sourcePage: string;
  defaults?: Partial<Pick<EnquiryInput, "propertyType" | "preferredLocation" | "message" | "interest">>;
};

const fieldClass =
  "h-12 rounded-none border-input bg-background px-4 text-sm shadow-none focus-visible:ring-1 focus-visible:ring-ring";

function FieldError({ id, message }: { id: string; message: string | undefined }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-2 text-xs font-medium text-destructive">
      {message}
    </p>
  );
}

export function EnquiryForm({ sourcePage, defaults }: Props) {
  const send = useServerFn(submitEnquiry);
  const mutation = useMutation({
    mutationFn: async (values: EnquiryInput) => {
      const result = await send({ data: values });
      if (!result.ok) throw new Error("not saved");
      return result;
    },
  });

  const emptyValues: EnquiryInput = {
    fullName: "",
    phone: "",
    email: "",
    interest: defaults?.interest ?? "",
    propertyType: defaults?.propertyType ?? "",
    preferredLocation: defaults?.preferredLocation ?? "",
    budgetRange: "",
    message: defaults?.message ?? "",
    sourcePage,
    company: "",
  };

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    defaultValues: emptyValues,
    mode: "onTouched",
  });

  if (mutation.isSuccess) {
    return (
      <div role="status" className="flex flex-col items-start bg-card p-8 shadow-elegant sm:p-12">
        <CheckCircle2 className="size-10 text-gold-deep" strokeWidth={1.25} />
        <h3 className="mt-6 text-4xl">Thank you. Your enquiry has been received.</h3>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          Our advisors now have your details and will be in touch. If you would like to speak
          sooner, message us on WhatsApp.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button
            type="button"
            variant="ink"
            size="xl"
            onClick={() => {
              reset(emptyValues);
              mutation.reset();
            }}
          >
            Send another enquiry
          </Button>
          <WhatsAppButton />
        </div>
      </div>
    );
  }

  const selects = [
    { name: "interest", label: "Interested In", options: interestOptions, placeholder: "Select one" },
    {
      name: "propertyType",
      label: "Property Type",
      options: propertyTypeOptions,
      placeholder: "Select a type",
    },
    {
      name: "budgetRange",
      label: "Budget Range",
      options: budgetOptions,
      placeholder: "Select a range",
    },
  ] as const;

  const selectField = (cfg: (typeof selects)[number]) => (
    <div key={cfg.name}>
      <Label htmlFor={`enquiry-${cfg.name}`} className="eyebrow text-[0.65rem] text-foreground">
        {cfg.label} <span aria-hidden="true">*</span>
      </Label>
      <Controller
        control={control}
        name={cfg.name}
        render={({ field }) => (
          <Select value={field.value} onValueChange={field.onChange}>
            <SelectTrigger
              id={`enquiry-${cfg.name}`}
              onBlur={field.onBlur}
              aria-invalid={errors[cfg.name] ? true : undefined}
              aria-describedby={errors[cfg.name] ? `enquiry-${cfg.name}-error` : undefined}
              className={`mt-2 w-full ${fieldClass}`}
            >
              <SelectValue placeholder={cfg.placeholder} />
            </SelectTrigger>
            <SelectContent className="rounded-none">
              {cfg.options.map((o) => (
                <SelectItem key={o} value={o} className="rounded-none">
                  {o}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      />
      <FieldError id={`enquiry-${cfg.name}-error`} message={errors[cfg.name]?.message} />
    </div>
  );

  const [interestCfg, typeCfg, budgetCfg] = selects;

  return (
    <form
      noValidate
      onSubmit={handleSubmit((values) => mutation.mutate(values))}
      className="bg-card p-6 shadow-elegant sm:p-10"
      aria-label="Property enquiry"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Label htmlFor="enquiry-fullName" className="eyebrow text-[0.65rem] text-foreground">
            Full Name <span aria-hidden="true">*</span>
          </Label>
          <Input
            id="enquiry-fullName"
            autoComplete="name"
            aria-invalid={errors.fullName ? true : undefined}
            aria-describedby={errors.fullName ? "enquiry-fullName-error" : undefined}
            className={`mt-2 ${fieldClass}`}
            {...register("fullName")}
          />
          <FieldError id="enquiry-fullName-error" message={errors.fullName?.message} />
        </div>

        <div>
          <Label htmlFor="enquiry-phone" className="eyebrow text-[0.65rem] text-foreground">
            Phone Number <span aria-hidden="true">*</span>
          </Label>
          <Input
            id="enquiry-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+91 98450 12345"
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={errors.phone ? "enquiry-phone-error" : undefined}
            className={`mt-2 ${fieldClass}`}
            {...register("phone")}
          />
          <FieldError id="enquiry-phone-error" message={errors.phone?.message} />
        </div>

        <div>
          <Label htmlFor="enquiry-email" className="eyebrow text-[0.65rem] text-foreground">
            Email Address <span aria-hidden="true">*</span>
          </Label>
          <Input
            id="enquiry-email"
            type="email"
            autoComplete="email"
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "enquiry-email-error" : undefined}
            className={`mt-2 ${fieldClass}`}
            {...register("email")}
          />
          <FieldError id="enquiry-email-error" message={errors.email?.message} />
        </div>

        {interestCfg ? selectField(interestCfg) : null}
        {typeCfg ? selectField(typeCfg) : null}

        <div>
          <Label
            htmlFor="enquiry-preferredLocation"
            className="eyebrow text-[0.65rem] text-foreground"
          >
            Preferred Location <span aria-hidden="true">*</span>
          </Label>
          <Input
            id="enquiry-preferredLocation"
            placeholder="e.g. Indiranagar"
            aria-invalid={errors.preferredLocation ? true : undefined}
            aria-describedby={
              errors.preferredLocation ? "enquiry-preferredLocation-error" : undefined
            }
            className={`mt-2 ${fieldClass}`}
            {...register("preferredLocation")}
          />
          <FieldError
            id="enquiry-preferredLocation-error"
            message={errors.preferredLocation?.message}
          />
        </div>

        {budgetCfg ? selectField(budgetCfg) : null}

        <div className="sm:col-span-2">
          <Label htmlFor="enquiry-message" className="eyebrow text-[0.65rem] text-foreground">
            Message
          </Label>
          <Textarea
            id="enquiry-message"
            rows={4}
            placeholder="Tell us a little about what you are looking for"
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? "enquiry-message-error" : undefined}
            className="mt-2 rounded-none border-input bg-background px-4 py-3 text-sm shadow-none"
            {...register("message")}
          />
          <FieldError id="enquiry-message-error" message={errors.message?.message} />
        </div>

        {/* Hidden from people; bots tend to fill it in. */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="enquiry-company">Company</label>
          <input id="enquiry-company" tabIndex={-1} autoComplete="off" {...register("company")} />
        </div>
      </div>

      {mutation.isError ? (
        <p
          role="alert"
          className="mt-6 flex items-start gap-3 border border-destructive/40 bg-destructive/5 p-4 text-sm text-destructive"
        >
          <TriangleAlert className="mt-0.5 size-4 shrink-0" />
          We could not send your enquiry. Please try again, or message us on WhatsApp.
        </p>
      ) : null}

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button type="submit" variant="ink" size="xl" disabled={mutation.isPending}>
          {mutation.isPending ? (
            <>
              <Loader2 className="animate-spin" />
              Sending…
            </>
          ) : (
            "Send Enquiry"
          )}
        </Button>
        <WhatsAppButton label="Or WhatsApp us" />
      </div>
      <p className="mt-5 text-xs text-muted-foreground">Fields marked * are required.</p>
    </form>
  );
}
