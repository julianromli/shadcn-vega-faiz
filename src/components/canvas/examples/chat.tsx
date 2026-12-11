import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  Cancel01Icon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  Copy01Icon,
  Download01Icon,
  File01Icon,
  Pdf01Icon,
  RepeatIcon,
  SparklesIcon,
  ThumbsUpIcon,
} from "@hugeicons/core-free-icons"

import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
} from "@/components/ui/attachment"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Bubble,
  BubbleContent,
  BubbleGroup,
  BubbleReactions,
} from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from "@/components/ui/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/components/ui/questionnaire"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace"
import { Comparison, Slot } from "@/components/canvas/group"
import { variants } from "@/components/canvas/variants"
import {
  AVATAR_IMAGE,
  LANDSCAPE_IMAGE,
} from "@/components/canvas/examples/fixtures"

const QUESTION = "Can you check the build logs?"
const ANSWER =
  "The build failed on a missing type. I fixed it and started a new build."

function SampleMessage({ align }: { align?: "start" | "end" }) {
  return (
    <Message align={align}>
      <MessageAvatar>
        <Avatar size="sm">
          <AvatarImage src={AVATAR_IMAGE} alt="Ada Lovelace" />
          <AvatarFallback>AL</AvatarFallback>
        </Avatar>
      </MessageAvatar>
      <MessageContent>
        <MessageHeader>Ada · 10:24</MessageHeader>
        <Bubble variant="secondary" align={align}>
          <BubbleContent>{QUESTION}</BubbleContent>
        </Bubble>
        <MessageFooter>Read</MessageFooter>
      </MessageContent>
    </Message>
  )
}

export function MessageExamples() {
  return (
    <>
      <Comparison title="Alignment · align" columns={2}>
        {variants.message.align.map((align) => (
          <Slot key={align} label={`align="${align}"`} layout="stretch">
            <SampleMessage align={align} />
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Composition" columns={2}>
        <Slot label="MessageGroup (conversation)" layout="stretch">
          <MessageGroup>
            <Message align="end">
              <MessageContent>
                <Bubble align="end">
                  <BubbleContent>{QUESTION}</BubbleContent>
                </Bubble>
              </MessageContent>
            </Message>
            <Message>
              <MessageAvatar>
                <Avatar size="sm">
                  <AvatarFallback>
                    <HugeiconsIcon
                      icon={SparklesIcon}
                      strokeWidth={2}
                      className="size-3.5"
                    />
                  </AvatarFallback>
                </Avatar>
              </MessageAvatar>
              <MessageContent>
                <Bubble variant="ghost">
                  <BubbleContent>{ANSWER}</BubbleContent>
                </Bubble>
                <MessageFooter>
                  <Button variant="ghost" size="icon-xs" aria-label="Copy">
                    <HugeiconsIcon icon={Copy01Icon} strokeWidth={2} />
                  </Button>
                  <Button variant="ghost" size="icon-xs" aria-label="Retry">
                    <HugeiconsIcon icon={RepeatIcon} strokeWidth={2} />
                  </Button>
                </MessageFooter>
              </MessageContent>
            </Message>
          </MessageGroup>
        </Slot>
      </Comparison>
    </>
  )
}

export function BubbleExamples() {
  return (
    <>
      <Comparison title="Style · variant" columns={4}>
        {variants.bubble.variant.map((variant) => (
          <Slot key={variant} label={`variant="${variant}"`} layout="stretch">
            <Bubble variant={variant}>
              <BubbleContent>{QUESTION}</BubbleContent>
            </Bubble>
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Alignment · align" columns={4}>
        {variants.bubble.align.map((align) => (
          <Slot key={align} label={`align="${align}"`} layout="stretch">
            <div className="flex w-full flex-col">
              <Bubble align={align}>
                <BubbleContent>{QUESTION}</BubbleContent>
              </Bubble>
            </div>
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Reactions · BubbleReactions side + align" columns={4}>
        {variants.bubble.reactionsSide.flatMap((side) =>
          variants.bubble.reactionsAlign.map((align) => (
            <Slot
              key={`${side}-${align}`}
              label={`side="${side}" align="${align}"`}
              className="py-6"
            >
              <Bubble variant="secondary">
                <BubbleContent>{QUESTION}</BubbleContent>
                <BubbleReactions side={side} align={align}>
                  <span aria-label="2 likes">👍 2</span>
                </BubbleReactions>
              </Bubble>
            </Slot>
          ))
        )}
      </Comparison>
      <Comparison title="Composition" columns={4}>
        <Slot label="BubbleGroup" layout="stretch">
          <BubbleGroup>
            <Bubble variant="secondary">
              <BubbleContent>Hi!</BubbleContent>
            </Bubble>
            <Bubble variant="secondary">
              <BubbleContent>{QUESTION}</BubbleContent>
            </Bubble>
          </BubbleGroup>
        </Slot>
        <Slot label="BubbleContent render={<button />}" layout="stretch">
          <Bubble variant="outline">
            <BubbleContent render={<button type="button" />}>
              Show the logs
            </BubbleContent>
          </Bubble>
        </Slot>
      </Comparison>
    </>
  )
}

const conversation = Array.from({ length: 12 }, (_, index) => ({
  id: `message-${index}`,
  from: index % 2 === 0 ? ("user" as const) : ("assistant" as const),
  text:
    index % 2 === 0
      ? `Question ${index / 2 + 1}: can you check step ${index / 2 + 1}?`
      : `Step ${(index + 1) / 2} passed. The output is in the log.`,
}))

function SampleMessageScroller({
  defaultScrollPosition,
}: {
  defaultScrollPosition?: "start" | "end"
}) {
  return (
    <MessageScrollerProvider defaultScrollPosition={defaultScrollPosition}>
      <MessageScroller className="relative h-72 w-full rounded-lg border">
        <MessageScrollerViewport aria-label="Conversation" className="p-4">
          <MessageScrollerContent className="gap-4">
            {conversation.map((message) => (
              <MessageScrollerItem key={message.id} messageId={message.id}>
                <Message align={message.from === "user" ? "end" : "start"}>
                  <MessageContent>
                    <Bubble
                      variant={
                        message.from === "user" ? "default" : "secondary"
                      }
                      align={message.from === "user" ? "end" : "start"}
                    >
                      <BubbleContent>{message.text}</BubbleContent>
                    </Bubble>
                  </MessageContent>
                </Message>
              </MessageScrollerItem>
            ))}
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton direction="start" />
        <MessageScrollerButton direction="end" />
      </MessageScroller>
    </MessageScrollerProvider>
  )
}

export function MessageScrollerExamples() {
  return (
    <Comparison
      title="Start position · defaultScrollPosition (both MessageScrollerButton directions)"
      columns={2}
    >
      {(["end", "start"] as const).map((position) => (
        <Slot
          key={position}
          label={`defaultScrollPosition="${position}"`}
          layout="stretch"
        >
          <SampleMessageScroller defaultScrollPosition={position} />
        </Slot>
      ))}
    </Comparison>
  )
}

function SampleAttachment(
  props: Pick<
    React.ComponentProps<typeof Attachment>,
    "size" | "orientation" | "state"
  >
) {
  return (
    <Attachment {...props}>
      <AttachmentMedia>
        <HugeiconsIcon icon={Pdf01Icon} strokeWidth={2} />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>report.pdf</AttachmentTitle>
        <AttachmentDescription>PDF · 2.4 MB</AttachmentDescription>
      </AttachmentContent>
      <AttachmentActions>
        <AttachmentAction aria-label="Remove report.pdf">
          <HugeiconsIcon icon={Cancel01Icon} strokeWidth={2} />
        </AttachmentAction>
      </AttachmentActions>
    </Attachment>
  )
}

export function AttachmentExamples() {
  return (
    <>
      <Comparison title="Size · size" columns={5}>
        {variants.attachment.size.map((size) => (
          <Slot key={size} label={`size="${size}"`}>
            <SampleAttachment size={size} />
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Orientation · orientation" columns={5}>
        {variants.attachment.orientation.map((orientation) => (
          <Slot key={orientation} label={`orientation="${orientation}"`}>
            <SampleAttachment orientation={orientation} />
          </Slot>
        ))}
      </Comparison>
      <Comparison title="State · state" columns={5}>
        {variants.attachment.state.map((state) => (
          <Slot key={state} label={`state="${state}"`}>
            <SampleAttachment state={state} />
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Media · AttachmentMedia variant" columns={5}>
        {variants.attachment.mediaVariant.map((variant) => (
          <Slot key={variant} label={`variant="${variant}"`}>
            <Attachment>
              <AttachmentMedia variant={variant}>
                {variant === "image" ? (
                  <img src={LANDSCAPE_IMAGE} alt="Mountains at noon" />
                ) : (
                  <HugeiconsIcon icon={File01Icon} strokeWidth={2} />
                )}
              </AttachmentMedia>
              <AttachmentContent>
                <AttachmentTitle>
                  {variant === "image" ? "mountains.png" : "notes.txt"}
                </AttachmentTitle>
                <AttachmentDescription>
                  {variant === "image" ? "PNG · 640 KB" : "Text · 2 KB"}
                </AttachmentDescription>
              </AttachmentContent>
            </Attachment>
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Composition" columns={5}>
        <Slot label="AttachmentGroup" layout="stretch">
          <AttachmentGroup>
            <SampleAttachment size="sm" />
            <SampleAttachment size="sm" state="uploading" />
          </AttachmentGroup>
        </Slot>
        <Slot label="AttachmentTrigger + download action">
          <Attachment>
            <AttachmentTrigger aria-label="Open report.pdf" />
            <AttachmentMedia>
              <HugeiconsIcon icon={Pdf01Icon} strokeWidth={2} />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>report.pdf</AttachmentTitle>
              <AttachmentDescription>PDF · 2.4 MB</AttachmentDescription>
            </AttachmentContent>
            <AttachmentActions>
              <AttachmentAction aria-label="Download report.pdf">
                <HugeiconsIcon icon={Download01Icon} strokeWidth={2} />
              </AttachmentAction>
            </AttachmentActions>
          </Attachment>
        </Slot>
      </Comparison>
    </>
  )
}

export function TraceExamples() {
  return (
    <>
      <Comparison title="Status · TraceLine status" columns={4}>
        <Slot label="no status" layout="stretch">
          <Trace>
            <TraceLine>
              <TraceIcon>
                <HugeiconsIcon icon={CheckmarkCircle02Icon} strokeWidth={2} />
              </TraceIcon>
              <TraceTitle>Ran the type checker</TraceTitle>
              <TraceDescription>2.1s</TraceDescription>
            </TraceLine>
          </Trace>
        </Slot>
        {variants.trace.status.map((status) => (
          <Slot key={status} label={`status="${status}"`} layout="stretch">
            <Trace>
              <TraceLine status={status}>
                <TraceIcon>
                  <HugeiconsIcon icon={Clock01Icon} strokeWidth={2} />
                </TraceIcon>
                <TraceTitle>Ran the type checker</TraceTitle>
                <TraceDescription>2.1s</TraceDescription>
              </TraceLine>
            </Trace>
          </Slot>
        ))}
      </Comparison>
      <Comparison title="Composition · TraceCollapsible" columns={4}>
        {[false, true].map((open) => (
          <Slot
            key={String(open)}
            label={open ? "defaultOpen" : "closed"}
            layout="stretch"
          >
            <Trace>
              <TraceCollapsible defaultOpen={open}>
                <TraceCollapsibleTrigger>
                  <TraceLine status="running">
                    <TraceIcon>
                      <HugeiconsIcon icon={SparklesIcon} strokeWidth={2} />
                    </TraceIcon>
                    <TraceTitle>Plan: fix the build</TraceTitle>
                    <TraceDescription>1 of 3 done</TraceDescription>
                  </TraceLine>
                </TraceCollapsibleTrigger>
                <TraceCollapsibleContent>
                  <Trace>
                    <TraceLine>
                      <TraceIcon>
                        <HugeiconsIcon
                          icon={CheckmarkCircle02Icon}
                          strokeWidth={2}
                        />
                      </TraceIcon>
                      <TraceTitle>Read the build log</TraceTitle>
                    </TraceLine>
                    <TraceLine status="running">
                      <TraceIcon>
                        <HugeiconsIcon icon={Clock01Icon} strokeWidth={2} />
                      </TraceIcon>
                      <TraceTitle>Fix the missing type</TraceTitle>
                    </TraceLine>
                    <TraceLine status="pending">
                      <TraceIcon>
                        <HugeiconsIcon icon={ThumbsUpIcon} strokeWidth={2} />
                      </TraceIcon>
                      <TraceTitle>Start a new build</TraceTitle>
                    </TraceLine>
                  </Trace>
                </TraceCollapsibleContent>
              </TraceCollapsible>
            </Trace>
          </Slot>
        ))}
      </Comparison>
    </>
  )
}

const questionnaireItems = [
  {
    name: "scope",
    required: true,
    choices: [
      { value: "component" },
      { value: "feature" },
      { value: "workspace", disabled: true },
    ],
  },
  {
    name: "detail",
    required: false,
    choices: [{ value: "focused" }, { value: "complete" }],
  },
] as const

function SampleQuestionnaire({
  shortcuts,
}: {
  shortcuts: "letters" | "numbers"
}) {
  const [submitted, setSubmitted] = React.useState<string | null>(null)

  return (
    <div className="flex w-full flex-col gap-3">
      <Questionnaire
        items={questionnaireItems}
        shortcuts={shortcuts}
        // The answers stay in this preview. Nothing is sent anywhere.
        onSubmit={(event) => {
          event.preventDefault()
          const data = new FormData(event.currentTarget)
          setSubmitted(
            `scope=${data.get("scope") ?? "none"}, detail=${data.get("detail") ?? "none"}`
          )
        }}
      >
        <QuestionnaireProgress />
        <QuestionnaireItem name="scope" required>
          <QuestionnaireTitle>Which files are in scope?</QuestionnaireTitle>
          <QuestionnaireDescription>
            Choose one, or write your own.
          </QuestionnaireDescription>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="component">
              Component only
              <QuestionnaireChoiceDescription>
                One file.
              </QuestionnaireChoiceDescription>
            </QuestionnaireChoice>
            <QuestionnaireChoice value="feature">
              Feature folder
            </QuestionnaireChoice>
            <QuestionnaireChoice value="workspace" disabled>
              Whole workspace
            </QuestionnaireChoice>
            <QuestionnaireInput
              aria-label="Another answer"
              placeholder="Another answer…"
            />
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>
        <QuestionnaireItem name="detail">
          <QuestionnaireTitle>How much detail?</QuestionnaireTitle>
          <QuestionnaireDescription>
            Skip this if you are not sure.
          </QuestionnaireDescription>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="focused">Focused</QuestionnaireChoice>
            <QuestionnaireChoice value="complete">
              Complete flow
            </QuestionnaireChoice>
          </QuestionnaireChoices>
        </QuestionnaireItem>
        <QuestionnaireActions>
          <QuestionnairePrevious />
          <QuestionnaireSkip />
          <QuestionnaireNext />
          <QuestionnaireSubmit />
        </QuestionnaireActions>
      </Questionnaire>
      <p role="status" className="text-xs text-muted-foreground">
        {submitted ? `Submitted in preview: ${submitted}` : ""}
      </p>
    </div>
  )
}

export function QuestionnaireExamples() {
  return (
    <Comparison title="Shortcut keys · shortcuts" columns={2}>
      {variants.questionnaire.shortcuts.map((shortcuts) => (
        <Slot
          key={shortcuts}
          label={`shortcuts="${shortcuts}"`}
          layout="stretch"
        >
          <SampleQuestionnaire shortcuts={shortcuts} />
        </Slot>
      ))}
    </Comparison>
  )
}
