import {
  documentSchema,
  Editor,
  type EditorDocument,
  type EditorNode,
  messageSchema,
} from "@calumet/elise-editor";
import { EditorContent } from "@calumet/elise-editor/render";
import { FormErrorSummary, FormField, useZodForm, z } from "@calumet/elise-forms";
import { formatDate, type TranslateFn, useLocale, useTranslation } from "@calumet/elise-i18n";
import { Download, Plus, Star, Trash2 } from "@calumet/elise-icons";
import { toast } from "@calumet/elise-toasts";
import { Box } from "@calumet/elise-ui/box";
import { Button } from "@calumet/elise-ui/button";
import { ButtonGroup } from "@calumet/elise-ui/button-group";
import { Calendar } from "@calumet/elise-ui/calendar";
import { Checkbox } from "@calumet/elise-ui/checkbox";
import { CheckboxGroup } from "@calumet/elise-ui/checkbox-group";
import { ColorPicker } from "@calumet/elise-ui/color-picker";
import { ComboboxField } from "@calumet/elise-ui/combobox";
import { DateField } from "@calumet/elise-ui/date-field";
import { DatePicker, DateRangePicker } from "@calumet/elise-ui/date-picker";
import { ErrorSummary } from "@calumet/elise-ui/error-summary";
import { Field } from "@calumet/elise-ui/field";
import { FileField } from "@calumet/elise-ui/file-field";
import { FileUpload, FileUploadItem, FileUploadList } from "@calumet/elise-ui/file-upload";
import { Input } from "@calumet/elise-ui/input";
import { Label } from "@calumet/elise-ui/label";
import { NumberField } from "@calumet/elise-ui/number-field";
import { OTPField } from "@calumet/elise-ui/otp-field";
import { PasswordField } from "@calumet/elise-ui/password-field";
import { RadioGroup, RadioGroupItem } from "@calumet/elise-ui/radio-group";
import { Rating } from "@calumet/elise-ui/rating";
import { SaveBar } from "@calumet/elise-ui/save-bar";
import { SearchField } from "@calumet/elise-ui/search-field";
import { SegmentedControl, SegmentedControlItem } from "@calumet/elise-ui/segmented-control";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@calumet/elise-ui/select";
import { Slider } from "@calumet/elise-ui/slider";
import { BlockStack, InlineStack } from "@calumet/elise-ui/stack";
import { Stepper, StepperItem, StepperTitle } from "@calumet/elise-ui/stepper";
import { Switch } from "@calumet/elise-ui/switch";
import { TagInput } from "@calumet/elise-ui/tag-input";
import { Text } from "@calumet/elise-ui/text";
import { Textarea } from "@calumet/elise-ui/textarea";
import { TimePicker } from "@calumet/elise-ui/time-picker";
import { Toggle } from "@calumet/elise-ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "@calumet/elise-ui/toggle-group";
import { ValueField } from "@calumet/elise-ui/value-field";
import { type ReactNode, useMemo, useState } from "react";

import type { Entry } from "./entry";

const COURSES = ["algebra", "biology", "physics", "history", "english"] as const;
const WEEKDAYS = ["mon", "tue", "wed", "thu", "fri"] as const;

const CalendarPreview = () => {
  const { locale } = useLocale();
  const [date, setDate] = useState<Date | undefined>(new Date());
  return (
    <Calendar
      mode="single"
      locale={locale}
      defaultMonth={date}
      selected={date}
      onSelect={setDate}
    />
  );
};

type Range = { from: Date | undefined; to?: Date };

const Titled = ({ label, children }: { label: string; children: ReactNode }) => (
  <BlockStack gap={2}>
    <Text size="sm" tone="muted">
      {label}
    </Text>
    {children}
  </BlockStack>
);

const isWeekend = (date: Date) => date.getDay() === 0 || date.getDay() === 6;

const CalendarDetail = () => {
  const { t, locale } = useTranslation("forms");
  const [range, setRange] = useState<Range>();
  const day = (date: Date) => formatDate(date, { locale, month: "long" });
  return (
    <BlockStack gap={3} align="start">
      <Text size="sm" tone="muted">
        {t("calendar.note")}
      </Text>
      <Calendar
        mode="range"
        locale={locale}
        numberOfMonths={2}
        min={1}
        selected={range}
        onSelect={setRange}
        disabled={[{ before: new Date() }, isWeekend]}
      />
      <Text size="sm">
        {range?.from && range.to
          ? t("calendar.range", { from: day(range.from), to: day(range.to) })
          : t("calendar.empty")}
      </Text>
    </BlockStack>
  );
};

const DatePickerPreview = () => {
  const [date, setDate] = useState<Date | undefined>(new Date());
  return (
    <div className="w-full max-w-60">
      <DatePicker value={date} onChange={setDate} />
    </div>
  );
};

const FIELD_SIZES = ["sm", "md", "lg", "xl"] as const;

const DatePickerDetail = () => {
  const { t, locale } = useTranslation("forms");
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [range, setRange] = useState<Range>({ from: undefined });
  return (
    <div className="w-full max-w-xs">
      <BlockStack gap={6}>
        <Titled label={t("date-picker.range")}>
          <DateRangePicker value={range} onChange={setRange} />
        </Titled>
        <Titled label={t("date-picker.format")}>
          <DatePicker
            value={date}
            onChange={setDate}
            formatLabel={(value) =>
              value ? formatDate(value, { locale, month: "long" }) : t("date-picker.empty")
            }
          />
        </Titled>
        <Titled label={t("date-picker.sizes")}>
          {FIELD_SIZES.map((size) => (
            <DatePicker key={size} size={size} value={date} onChange={setDate} />
          ))}
        </Titled>
      </BlockStack>
    </div>
  );
};

const SliderPreview = () => {
  const { t } = useTranslation("forms");
  const [attendance, setAttendance] = useState([80]);
  return (
    <div className="w-full max-w-60">
      <BlockStack gap={3}>
        <InlineStack align="baseline" justify="between" gap={2}>
          <Label htmlFor="preview-slider">{t("slider.label")}</Label>
          <Text as="span" size="sm" tone="muted" tabular>
            {attendance[0]}%
          </Text>
        </InlineStack>
        <Slider
          id="preview-slider"
          value={attendance}
          onValueChange={setAttendance}
          max={100}
          step={5}
        />
      </BlockStack>
    </div>
  );
};

const SegmentedControlPreview = () => {
  const { t } = useTranslation("forms");
  const [view, setView] = useState("week");
  return (
    <SegmentedControl
      value={view}
      onValueChange={setView}
      aria-label={t("segmented-control.label")}
    >
      <SegmentedControlItem value="day">{t("segmented-control.day")}</SegmentedControlItem>
      <SegmentedControlItem value="week">{t("segmented-control.week")}</SegmentedControlItem>
      <SegmentedControlItem value="month">{t("segmented-control.month")}</SegmentedControlItem>
    </SegmentedControl>
  );
};

const EnrollmentForm = () => {
  const { t } = useTranslation("forms");
  const schema = useMemo(
    () =>
      z.object({
        student: z.string().min(2, t("form-field.studentError")),
        email: z.email(t("form-field.emailError")),
      }),
    [t],
  );
  const form = useZodForm(schema, { defaultValues: { student: "", email: "" } });
  return (
    <form
      method="post"
      noValidate
      onSubmit={form.handleSubmit(() => form.reset())}
      className="flex w-full max-w-60 flex-col gap-4"
    >
      <FormField form={form} name="student" label={t("form-field.student")}>
        <Input placeholder="Danna Prada" />
      </FormField>
      <FormField form={form} name="email" label={t("form-field.email")}>
        <Input type="email" placeholder="acudiente@calumet.uis.edu.co" />
      </FormField>
      <Button type="submit" size="sm">
        {t("form-field.submit")}
      </Button>
    </form>
  );
};

const FormPreview = () => {
  const { locale } = useLocale();
  return <EnrollmentForm key={locale} />;
};

const GRADES = ["eighth", "ninth", "tenth", "eleventh"] as const;

const FullEnrollmentForm = () => {
  const { t } = useTranslation("forms");
  const schema = useMemo(
    () =>
      z.object({
        student: z.string().min(2, t("form-field.studentError")),
        email: z.email(t("form-field.emailError")),
        grade: z.string().min(1, t("form-field.gradeError")),
        terms: z.boolean().refine(Boolean, t("form-field.termsError")),
      }),
    [t],
  );
  const form = useZodForm(schema, {
    defaultValues: { student: "", email: "", grade: "", terms: false },
    shouldFocusError: false,
  });
  return (
    <form
      method="post"
      noValidate
      onSubmit={form.handleSubmit(({ student }) => {
        toast({
          title: t("form-field.saved"),
          description: t("form-field.savedDetail", { student }),
        });
        form.reset();
      })}
      className="flex w-full max-w-md flex-col gap-4"
    >
      <FormErrorSummary form={form} />
      <FormField form={form} name="student" label={t("form-field.student")}>
        <Input />
      </FormField>
      <FormField form={form} name="email" label={t("form-field.email")}>
        <Input type="email" />
      </FormField>
      <FormField form={form} name="grade" label={t("select.label")}>
        {({ value, onChange, onBlur, name, ref, ...control }) => (
          <Select name={name} value={value} onValueChange={onChange}>
            <SelectTrigger {...control} ref={ref} onBlur={onBlur}>
              <SelectValue placeholder={t("select.placeholder")} />
            </SelectTrigger>
            <SelectContent>
              {GRADES.map((grade) => (
                <SelectItem key={grade} value={grade}>
                  {t(`select.${grade}`)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      </FormField>
      <FormField form={form} name="terms">
        {(field, state) => (
          <Checkbox
            id={field.id}
            label={t("form-field.terms")}
            error={state.error}
            checked={field.value}
            onCheckedChange={field.onChange}
          />
        )}
      </FormField>
      <Button type="submit">{t("form-field.submit")}</Button>
    </form>
  );
};

const FormDetail = () => <FullEnrollmentForm key={useLocale().locale} />;

const BUTTON_VARIANTS = ["solid", "outline", "ghost"] as const;
const BUTTON_TONES = ["success", "warning", "danger"] as const;
const BUTTON_SIZES = ["xs", "sm", "md", "lg", "xl"] as const;

const ButtonRow = ({ label, children }: { label: string; children: ReactNode }) => (
  <Titled label={label}>
    <InlineStack gap={2} wrap align="center">
      {children}
    </InlineStack>
  </Titled>
);

const ButtonDetail = () => {
  const { t } = useTranslation("forms");
  return (
    <BlockStack gap={6}>
      <ButtonRow label={t("button.variants")}>
        {BUTTON_VARIANTS.map((variant) => (
          <Button key={variant} variant={variant}>
            {variant}
          </Button>
        ))}
      </ButtonRow>
      {BUTTON_TONES.map((tone) => (
        <ButtonRow key={tone} label={t("button.tone", { tone })}>
          {BUTTON_VARIANTS.map((variant) => (
            <Button key={variant} variant={variant} tone={tone}>
              {variant}
            </Button>
          ))}
        </ButtonRow>
      ))}
      <ButtonRow label={t("button.sizes")}>
        {BUTTON_SIZES.map((size) => (
          <Button key={size} size={size} variant="outline">
            {size}
          </Button>
        ))}
      </ButtonRow>
      <ButtonRow label={t("button.icons")}>
        <Button>
          <Plus aria-hidden />
          {t("button.newCourse")}
        </Button>
        <Button variant="outline">
          <Download aria-hidden />
          {t("button.export")}
        </Button>
        <Button variant="outline" size="icon" aria-label={t("button.export")}>
          <Download aria-hidden />
        </Button>
        <Button variant="ghost" size="icon-sm" tone="danger" aria-label={t("button.delete")}>
          <Trash2 aria-hidden />
        </Button>
      </ButtonRow>
      <ButtonRow label={t("button.states")}>
        <Button loading>{t("button.saving")}</Button>
        <Button disabled>{t("button.disabled")}</Button>
        <Button variant="outline" disabled>
          {t("button.disabled")}
        </Button>
      </ButtonRow>
      <ButtonRow label={t("button.fullWidth")}>
        <Button fullWidth>{t("button.enroll")}</Button>
      </ButtonRow>
    </BlockStack>
  );
};

const block = (id: string, type: string, text: string, extra = {}): EditorNode => ({
  id,
  type,
  ...extra,
  children: [{ text }],
});

const NUMBERED = { listStyleType: "decimal", indent: 1 };
const BULLETED = { listStyleType: "disc", indent: 1 };

const messageOf = (t: TranslateFn, locale: string): EditorDocument => ({
  version: 1,
  locale,
  content: [
    {
      id: "intro",
      type: "p",
      children: [
        { text: t("editor.intro") },
        { text: t("editor.missing"), bold: true },
        { text: ":" },
      ],
    },
    block("first", "p", t("editor.first"), NUMBERED),
    block("second", "p", t("editor.second"), NUMBERED),
  ],
});

const row = (id: string, type: "th" | "td", cells: string[]): EditorNode => ({
  id,
  type: "tr",
  children: cells.map((cell, n) => ({
    id: `${id}-${n}`,
    type,
    children: [block(`${id}-${n}-p`, "p", cell)],
  })),
});

const pageOf = (t: TranslateFn, locale: string): EditorDocument => ({
  version: 1,
  locale,
  content: [
    block("lead", "p", t("editor.page.lead")),
    block("before", "h2", t("editor.page.before")),
    block("score", "p", t("editor.page.score"), BULLETED),
    block("identity", "p", t("editor.page.identity"), BULLETED),
    block("form", "p", t("editor.page.form"), BULLETED),
    block("calendar", "h2", t("editor.page.calendar")),
    {
      id: "dates",
      type: "table",
      children: [
        row("dates-0", "th", [t("editor.page.stage"), t("editor.page.date")]),
        row("dates-1", "td", [t("editor.page.enrollment"), t("editor.page.enrollmentDate")]),
        row("dates-2", "td", [t("editor.page.admitted"), t("editor.page.admittedDate")]),
      ],
    },
    {
      id: "notice",
      type: "callout",
      tone: "info",
      children: [block("notice-p", "p", t("editor.page.notice"))],
    },
  ],
});

const MessageEditor = () => {
  const { t, locale } = useTranslation("forms");
  const [value, setValue] = useState(() => messageOf(t, locale));
  return (
    <div className="w-full max-w-md">
      <Editor
        schema={messageSchema}
        value={value}
        onChange={setValue}
        aria-label={t("editor.label")}
      />
    </div>
  );
};

const PageEditor = () => {
  const { t, locale } = useTranslation("forms");
  const [value, setValue] = useState(() => pageOf(t, locale));
  return (
    <BlockStack gap={6}>
      <Editor
        schema={documentSchema}
        value={value}
        onChange={setValue}
        aria-label={t("editor.page.label")}
      />
      <BlockStack gap={2}>
        <Text size="sm" tone="muted">
          {t("editor.page.reads")}
        </Text>
        <Box background="card" border radius="xl" padding={6}>
          <EditorContent value={value} schema={documentSchema} />
        </Box>
      </BlockStack>
    </BlockStack>
  );
};

const EditorPreview = () => <MessageEditor key={useLocale().locale} />;
const EditorDetail = () => <PageEditor key={useLocale().locale} />;

const FileFieldPreview = () => {
  const { t } = useTranslation("forms");
  const [file, setFile] = useState<File | null>();
  return (
    <div className="w-full max-w-72">
      <FileField
        label={t("file-field.label")}
        description={t("file-field.description")}
        accept=".pdf"
        value={file === undefined ? { name: t("file-upload.file"), size: 482304 } : file}
        onChange={setFile}
        emptyLabel={t("file-field.empty")}
      />
    </div>
  );
};

const NO_GUARDIAN = { name: "", phone: "" };

const ValueFieldPreview = () => {
  const { t } = useTranslation("forms");
  const [saved, setSaved] = useState<typeof NO_GUARDIAN | null>({
    name: "Nestor Clavijo",
    phone: "310 555 0142",
  });
  const [draft, setDraft] = useState(saved ?? NO_GUARDIAN);
  return (
    <div className="w-full max-w-60">
      <ValueField
        label={t("value-field.label")}
        addLabel={t("value-field.add")}
        lines={saved ?? undefined}
        onDone={() => setSaved(draft)}
        onCancel={() => setDraft(saved ?? NO_GUARDIAN)}
        onClear={() => {
          setSaved(null);
          setDraft(NO_GUARDIAN);
        }}
      >
        <BlockStack gap={3}>
          <Field label={t("value-field.name")}>
            {(props) => (
              <Input
                {...props}
                value={draft.name}
                onChange={(event) => setDraft({ ...draft, name: event.target.value })}
              />
            )}
          </Field>
          <Field label={t("value-field.phone")}>
            {(props) => (
              <Input
                {...props}
                value={draft.phone}
                onChange={(event) => setDraft({ ...draft, phone: event.target.value })}
              />
            )}
          </Field>
        </BlockStack>
      </ValueField>
    </div>
  );
};

const REQUIRED = ["name", "email"] as const;

const ErrorSummaryPreview = () => {
  const { t } = useTranslation("forms");
  const [values, setValues] = useState({ name: "", email: "" });
  const [missing, setMissing] = useState<(typeof REQUIRED)[number][]>([]);
  const [submitCount, setSubmitCount] = useState(0);
  return (
    <form
      noValidate
      method="post"
      className="flex w-full max-w-60 flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        setMissing(REQUIRED.filter((field) => !values[field].trim()));
        setSubmitCount((count) => count + 1);
      }}
    >
      <ErrorSummary
        title={t("error-summary.title")}
        errors={missing.map((field) => ({
          id: `error-summary-${field}`,
          message: t(`error-summary.${field}Error`),
        }))}
        submitCount={submitCount}
      />
      {REQUIRED.map((field) => (
        <Field
          key={field}
          id={`error-summary-${field}`}
          label={t(`error-summary.${field}`)}
          error={missing.includes(field) ? t(`error-summary.${field}Error`) : undefined}
        >
          {(props) => (
            <Input
              {...props}
              value={values[field]}
              onChange={(event) => setValues({ ...values, [field]: event.target.value })}
            />
          )}
        </Field>
      ))}
      <Button type="submit">{t("error-summary.save")}</Button>
    </form>
  );
};

const SaveBarPreview = () => {
  const { t } = useTranslation("forms");
  const [saved, setSaved] = useState("Matemáticas 7B");
  const [name, setName] = useState(saved);
  return (
    <div className="w-full max-w-60">
      <Field label={t("save-bar.label")} description={t("save-bar.description")}>
        {(props) => (
          <Input {...props} value={name} onChange={(event) => setName(event.target.value)} />
        )}
      </Field>
      <SaveBar
        dirty={name !== saved}
        onSave={() => setSaved(name)}
        onDiscard={() => setName(saved)}
      />
    </div>
  );
};

export const forms: Entry[] = [
  {
    slug: "button",
    name: "Button",
    category: "forms",
    source: "@calumet/elise-ui/button",
    Preview: () => {
      const { t } = useTranslation("forms");
      return (
        <InlineStack gap={2} wrap justify="center">
          <Button>{t("button.save")}</Button>
          <Button variant="outline">{t("button.cancel")}</Button>
          <Button variant="ghost">{t("button.skip")}</Button>
        </InlineStack>
      );
    },
    Detail: ButtonDetail,
  },
  {
    slug: "input",
    name: "Input",
    category: "forms",
    source: "@calumet/elise-ui/input",
    Preview: () => {
      const { t } = useTranslation("forms");
      return (
        <div className="w-full max-w-60">
          <Input aria-label={t("input.label")} defaultValue="Luis Ignacio Gonzalez" />
        </div>
      );
    },
  },
  {
    slug: "calendar",
    name: "Calendar",
    category: "forms",
    source: "@calumet/elise-ui/calendar",
    span: "tall",
    Preview: CalendarPreview,
    Detail: CalendarDetail,
  },
  {
    slug: "select",
    name: "Select",
    category: "forms",
    source: "@calumet/elise-ui/select",
    Preview: () => {
      const { t } = useTranslation("forms");
      return (
        <div className="w-full max-w-60">
          <Select defaultValue="ninth">
            <SelectTrigger aria-label={t("select.label")}>
              <SelectValue placeholder={t("select.placeholder")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="eighth">{t("select.eighth")}</SelectItem>
              <SelectItem value="ninth">{t("select.ninth")}</SelectItem>
              <SelectItem value="tenth">{t("select.tenth")}</SelectItem>
              <SelectItem value="eleventh">{t("select.eleventh")}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      );
    },
  },
  {
    slug: "checkbox",
    name: "Checkbox",
    category: "forms",
    source: "@calumet/elise-ui/checkbox",
    Preview: () => {
      const { t } = useTranslation("forms");
      return (
        <Checkbox
          label={t("checkbox.label")}
          description={t("checkbox.description")}
          defaultChecked
        />
      );
    },
  },
  {
    slug: "switch",
    name: "Switch",
    category: "forms",
    source: "@calumet/elise-ui/switch",
    Preview: () => {
      const { t } = useTranslation("forms");
      return (
        <Switch label={t("switch.label")} description={t("switch.description")} defaultChecked />
      );
    },
  },
  {
    slug: "search-field",
    name: "SearchField",
    category: "forms",
    source: "@calumet/elise-ui/search-field",
    Preview: () => {
      const { t } = useTranslation("forms");
      return (
        <div className="w-full max-w-60">
          <SearchField
            label={t("search-field.label")}
            labelHidden
            placeholder={t("search-field.label")}
          />
        </div>
      );
    },
  },
  {
    slug: "field",
    name: "Field",
    category: "forms",
    source: "@calumet/elise-ui/field",
    Preview: () => {
      const { t } = useTranslation("forms");
      return (
        <div className="w-full max-w-60">
          <Field label={t("field.label")} error={t("field.error")} required>
            {(control) => <Input type="email" defaultValue="lipez@calumet" {...control} />}
          </Field>
        </div>
      );
    },
  },
  {
    slug: "radio-group",
    name: "RadioGroup",
    category: "forms",
    source: "@calumet/elise-ui/radio-group",
    Preview: () => {
      const { t } = useTranslation("forms");
      return (
        <RadioGroup label={t("radio-group.label")} defaultValue="morning">
          <RadioGroupItem value="morning" label={t("radio-group.morning")} />
          <RadioGroupItem value="afternoon" label={t("radio-group.afternoon")} />
          <RadioGroupItem value="saturday" label={t("radio-group.saturday")} />
        </RadioGroup>
      );
    },
  },
  {
    slug: "slider",
    name: "Slider",
    category: "forms",
    source: "@calumet/elise-ui/slider",
    Preview: SliderPreview,
  },
  {
    slug: "combobox",
    name: "Combobox",
    category: "forms",
    source: "@calumet/elise-ui/combobox",
    Preview: () => {
      const { t } = useTranslation("forms");
      return (
        <div className="w-full max-w-60">
          <ComboboxField
            aria-label={t("combobox.label")}
            options={COURSES.map((course) => ({
              value: course,
              label: t(`combobox.course.${course}`),
            }))}
            defaultValue="algebra"
            placeholder={t("combobox.placeholder")}
            searchPlaceholder={t("combobox.search")}
          />
        </div>
      );
    },
  },
  {
    slug: "color-picker",
    name: "ColorPicker",
    category: "forms",
    source: "@calumet/elise-ui/color-picker",
    span: "tall",
    Preview: () => <ColorPicker defaultValue="#0f766e" />,
  },
  {
    slug: "segmented-control",
    name: "SegmentedControl",
    category: "forms",
    source: "@calumet/elise-ui/segmented-control",
    Preview: SegmentedControlPreview,
  },
  {
    slug: "button-group",
    name: "ButtonGroup",
    category: "forms",
    source: "@calumet/elise-ui/button-group",
    Preview: () => {
      const { t } = useTranslation("forms");
      return (
        <ButtonGroup attached accessibilityLabel={t("button-group.label")}>
          <Button size="sm" variant="outline">
            {t("button-group.list")}
          </Button>
          <Button size="sm" variant="outline">
            {t("button-group.cards")}
          </Button>
          <Button size="sm" variant="outline">
            {t("button-group.schedule")}
          </Button>
        </ButtonGroup>
      );
    },
  },
  {
    slug: "textarea",
    name: "Textarea",
    category: "forms",
    source: "@calumet/elise-ui/textarea",
    Preview: () => {
      const { t, locale } = useTranslation("forms");
      return (
        <div className="w-full max-w-60">
          <Textarea
            key={locale}
            className="max-h-38"
            aria-label={t("textarea.label")}
            defaultValue={t("textarea.value")}
          />
        </div>
      );
    },
  },
  {
    slug: "number-field",
    name: "NumberField",
    category: "forms",
    source: "@calumet/elise-ui/number-field",
    Preview: () => {
      const { t } = useTranslation("forms");
      return (
        <div className="w-full max-w-60">
          <NumberField
            label={t("number-field.label")}
            defaultValue="4.5"
            min={0}
            max={5}
            step={0.1}
          />
        </div>
      );
    },
  },
  {
    slug: "checkbox-group",
    name: "CheckboxGroup",
    category: "forms",
    source: "@calumet/elise-ui/checkbox-group",
    Preview: () => {
      const { t } = useTranslation("forms");
      return (
        <CheckboxGroup label={t("checkbox-group.label")}>
          <Checkbox name="grades" label={t("checkbox-group.grades")} defaultChecked />
          <Checkbox name="absences" label={t("checkbox-group.absences")} defaultChecked />
          <Checkbox name="meetings" label={t("checkbox-group.meetings")} />
        </CheckboxGroup>
      );
    },
  },
  {
    slug: "file-upload",
    name: "FileUpload",
    category: "forms",
    source: "@calumet/elise-ui/file-upload",
    span: "tall",
    Preview: () => {
      const { t } = useTranslation("forms");
      return (
        <div className="w-full max-w-60">
          <BlockStack gap={3}>
            <FileUpload accept=".pdf" label={t("file-upload.label")} hint={t("file-upload.hint")} />
            <FileUploadList>
              <FileUploadItem name={t("file-upload.file")} size={482304} />
            </FileUploadList>
          </BlockStack>
        </div>
      );
    },
  },
  {
    slug: "date-picker",
    name: "DatePicker",
    category: "forms",
    source: "@calumet/elise-ui/date-picker",
    Preview: DatePickerPreview,
    Detail: DatePickerDetail,
  },
  {
    slug: "rating",
    name: "Rating",
    category: "forms",
    source: "@calumet/elise-ui/rating",
    Preview: () => {
      const { t } = useTranslation("forms");
      return <Rating defaultValue={4} size="lg" aria-label={t("rating.label")} />;
    },
  },
  {
    slug: "toggle",
    name: "Toggle",
    category: "forms",
    source: "@calumet/elise-ui/toggle",
    Preview: () => {
      const { t } = useTranslation("forms");
      return (
        <Toggle defaultPressed>
          <Star aria-hidden className="size-icon-md" />
          {t("toggle.label")}
        </Toggle>
      );
    },
  },
  {
    slug: "tag-input",
    name: "TagInput",
    category: "forms",
    source: "@calumet/elise-ui/tag-input",
    Preview: () => {
      const { t, locale } = useTranslation("forms");
      return (
        <div className="w-full max-w-60">
          <TagInput
            key={locale}
            label={t("tag-input.label")}
            defaultValue={[t("tag-input.algebra"), t("tag-input.physics")]}
            placeholder={t("tag-input.placeholder")}
          />
        </div>
      );
    },
  },
  {
    slug: "form-field",
    name: "FormField",
    category: "forms",
    source: "@calumet/elise-forms",
    span: "tall",
    Preview: FormPreview,
    Detail: FormDetail,
  },
  {
    slug: "time-picker",
    name: "TimePicker",
    category: "forms",
    source: "@calumet/elise-ui/time-picker",
    Preview: () => {
      const { t } = useTranslation("forms");
      return (
        <div className="w-full max-w-60">
          <TimePicker label={t("time-picker.label")} defaultValue="07:00" />
        </div>
      );
    },
  },
  {
    slug: "toggle-group",
    name: "ToggleGroup",
    category: "forms",
    source: "@calumet/elise-ui/toggle-group",
    Preview: () => {
      const { t } = useTranslation("forms");
      return (
        <ToggleGroup
          type="multiple"
          defaultValue={["mon", "wed", "fri"]}
          aria-label={t("toggle-group.label")}
        >
          {WEEKDAYS.map((day) => (
            <ToggleGroupItem key={day} value={day} aria-label={t(`toggle-group.${day}.name`)}>
              {t(`toggle-group.${day}.short`)}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      );
    },
  },
  {
    slug: "otp-field",
    name: "OTPField",
    category: "forms",
    source: "@calumet/elise-ui/otp-field",
    Preview: () => <OTPField length={4} defaultValue="27" />,
  },
  {
    slug: "password-field",
    name: "PasswordField",
    category: "forms",
    source: "@calumet/elise-ui/password-field",
    Preview: () => {
      const { t, locale } = useTranslation("forms");
      return (
        <div className="w-full max-w-60">
          <PasswordField
            key={locale}
            aria-label={t("password-field.label")}
            autoComplete="new-password"
            defaultValue={t("password-field.value")}
          />
        </div>
      );
    },
  },
  {
    slug: "stepper",
    name: "Stepper",
    category: "forms",
    source: "@calumet/elise-ui/stepper",
    Preview: () => {
      const { t } = useTranslation("forms");
      return (
        <div className="w-full max-w-60">
          <Stepper>
            <StepperItem status="complete">
              <StepperTitle>{t("stepper.details")}</StepperTitle>
            </StepperItem>
            <StepperItem status="current" indicator={2}>
              <StepperTitle>{t("stepper.courses")}</StepperTitle>
            </StepperItem>
            <StepperItem status="upcoming" indicator={3} last>
              <StepperTitle>{t("stepper.payment")}</StepperTitle>
            </StepperItem>
          </Stepper>
        </div>
      );
    },
  },
  {
    slug: "editor",
    name: "Editor",
    category: "forms",
    source: "@calumet/elise-editor",
    span: "wide",
    Preview: EditorPreview,
    Detail: EditorDetail,
  },
  {
    slug: "date-field",
    name: "DateField",
    category: "forms",
    source: "@calumet/elise-ui/date-field",
    Preview: () => {
      const { t } = useTranslation("forms");
      return (
        <div className="w-full max-w-60">
          <DateField
            label={t("date-field.label")}
            description={t("date-field.description")}
            defaultValue="2026-02-02"
          />
        </div>
      );
    },
  },
  {
    slug: "file-field",
    name: "FileField",
    category: "forms",
    source: "@calumet/elise-ui/file-field",
    Preview: FileFieldPreview,
  },
  {
    slug: "value-field",
    name: "ValueField",
    category: "forms",
    source: "@calumet/elise-ui/value-field",
    Preview: ValueFieldPreview,
  },
  {
    slug: "error-summary",
    name: "ErrorSummary",
    category: "forms",
    source: "@calumet/elise-ui/error-summary",
    span: "tall",
    Preview: ErrorSummaryPreview,
    Detail: FormDetail,
  },
  {
    slug: "save-bar",
    name: "SaveBar",
    category: "forms",
    source: "@calumet/elise-ui/save-bar",
    Preview: SaveBarPreview,
  },
];
