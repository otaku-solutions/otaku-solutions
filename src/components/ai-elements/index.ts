// AI Elements - Component library for AI chat interfaces

// Chain of Thought - Display AI reasoning steps
export {
  ChainOfThought,
  ChainOfThoughtContent,
  ChainOfThoughtHeader,
  ChainOfThoughtStep,
  ChainOfThoughtSteps,
  ChainOfThoughtSummary,
  type ChainOfThoughtContentProps,
  type ChainOfThoughtHeaderProps,
  type ChainOfThoughtProps,
  type ChainOfThoughtStepProps,
  type ChainOfThoughtStepsProps,
  type ChainOfThoughtSummaryProps,
} from "./chain-of-thought";

// Checkpoint - Conversation checkpoints and restore
export {
  Checkpoint,
  CheckpointActions,
  CheckpointContent,
  CheckpointIcon,
  CheckpointMessageCount,
  CheckpointMeta,
  CheckpointRestoreButton,
  CheckpointTimestamp,
  CheckpointTitle,
  type CheckpointActionsProps,
  type CheckpointContentProps,
  type CheckpointIconProps,
  type CheckpointMessageCountProps,
  type CheckpointMetaProps,
  type CheckpointProps,
  type CheckpointRestoreButtonProps,
  type CheckpointTimestampProps,
  type CheckpointTitleProps,
} from "./checkpoint";

// Code Block - Syntax highlighted code display
export { CodeBlock, type CodeBlockProps } from "./code-block";

// Confirmation - Tool approval workflows
export {
  Confirmation,
  ConfirmationActions,
  ConfirmationApproveButton,
  ConfirmationContent,
  ConfirmationDenyButton,
  ConfirmationDescription,
  ConfirmationDetails,
  ConfirmationHeader,
  type ConfirmationActionsProps,
  type ConfirmationApproveButtonProps,
  type ConfirmationContentProps,
  type ConfirmationDenyButtonProps,
  type ConfirmationDescriptionProps,
  type ConfirmationDetailsProps,
  type ConfirmationHeaderProps,
  type ConfirmationProps,
} from "./confirmation";

// Context - Token usage and cost display
export {
  Context,
  ContextCost,
  ContextDivider,
  ContextIcon,
  ContextItem,
  ContextLabel,
  ContextLatency,
  ContextModel,
  ContextTokens,
  ContextValue,
  type ContextCostProps,
  type ContextDividerProps,
  type ContextIconProps,
  type ContextItemProps,
  type ContextLabelProps,
  type ContextLatencyProps,
  type ContextModelProps,
  type ContextProps,
  type ContextTokensProps,
  type ContextValueProps,
} from "./context";

// Conversation - Chat container and scroll management
export {
  Conversation,
  ConversationContent,
  ConversationEmptyState,
  ConversationScrollButton,
  type ConversationContentProps,
  type ConversationEmptyStateProps,
  type ConversationProps,
  type ConversationScrollButtonProps,
} from "./conversation";

// Inline Citation - Source citations in AI responses
export {
  CitationList,
  CitationListItem,
  CitationListTitle,
  InlineCitation,
  InlineCitationTooltip,
  type CitationListItemProps,
  type CitationListProps,
  type CitationListTitleProps,
  type InlineCitationProps,
  type InlineCitationTooltipProps,
} from "./inline-citation";

// Message - Chat message display
export {
  Message,
  MessageAction,
  MessageActions,
  MessageAttachment,
  MessageAttachments,
  MessageBranch,
  MessageBranchContent,
  MessageBranchNext,
  MessageBranchPage,
  MessageBranchPrevious,
  MessageBranchSelector,
  MessageContent,
  MessageResponse,
  MessageToolbar,
  type MessageActionProps,
  type MessageActionsProps,
  type MessageAttachmentProps,
  type MessageAttachmentsProps,
  type MessageBranchContentProps,
  type MessageBranchNextProps,
  type MessageBranchPageProps,
  type MessageBranchPreviousProps,
  type MessageBranchProps,
  type MessageBranchSelectorProps,
  type MessageContentProps,
  type MessageProps,
  type MessageResponseProps,
  type MessageToolbarProps,
} from "./message";

// Model Selector - Searchable model picker
export {
  ModelQuickSelector,
  ModelSelector,
  type Model,
  type ModelQuickSelectorProps,
  type ModelSelectorProps,
} from "./model-selector";

// Plan - Execution plan display
export {
  Plan,
  PlanContent,
  PlanHeader,
  PlanStep,
  PlanSteps,
  PlanSummary,
  type PlanContentProps,
  type PlanHeaderProps,
  type PlanProps,
  type PlanStatus,
  type PlanStepProps,
  type PlanStepsProps,
  type PlanSummaryProps,
} from "./plan";

// Prompt Input - Comprehensive input with attachments
export {
  PromptInput,
  SimplePromptInput,
  type PromptInputProps,
  type SimplePromptInputProps,
  // Composable input components
  Input,
  PromptInputTextarea,
  PromptInputActions,
  PromptInputAction,
  type InputProps,
  type PromptInputTextareaProps,
  type PromptInputActionsProps,
  type PromptInputActionProps,
} from "./prompt-input";

// Queue - Lists, todos, and workflow progress
export {
  Queue,
  QueueContent,
  QueueHeader,
  QueueItem,
  QueueItems,
  QueueList,
  QueueSummary,
  QueueWorkflow,
  QueueWorkflowStep,
  type QueueContentProps,
  type QueueHeaderProps,
  type QueueItemProps,
  type QueueItemsProps,
  type QueueItemStatus,
  type QueueListProps,
  type QueueProps,
  type QueueSummaryProps,
  type QueueWorkflowProps,
  type QueueWorkflowStepProps,
} from "./queue";

// Tool - Tool call display
export {
  Tool,
  ToolContent,
  ToolHeader,
  ToolInput,
  ToolOutput,
  type ToolContentProps,
  type ToolHeaderProps,
  type ToolInputProps,
  type ToolOutputProps,
  type ToolProps,
} from "./tool";

// Reasoning - AI reasoning display with auto-open during streaming
export {
  Reasoning,
  ReasoningContent,
  ReasoningTrigger,
  type ReasoningContentProps,
  type ReasoningProps,
  type ReasoningTriggerProps,
} from "./reasoning";

// Shimmer - Animated shimmer effect for loading states
export {
  Shimmer,
  ShimmerLoading,
  type ShimmerLoadingProps,
  type ShimmerProps,
} from "./shimmer";

// Sources - Display sources/citations for AI responses
export {
  Source,
  Sources,
  SourcesContent,
  SourcesList,
  SourcesListItem,
  SourcesTrigger,
  type SourceProps,
  type SourcesContentProps,
  type SourcesListItemProps,
  type SourcesListProps,
  type SourcesProps,
  type SourcesTriggerProps,
} from "./sources";

// Suggestion - Clickable suggestion chips
export {
  Suggestion,
  SuggestionCard,
  SuggestionChip,
  Suggestions,
  SuggestionsGrid,
  SuggestionsInline,
  type SuggestionCardProps,
  type SuggestionChipProps,
  type SuggestionProps,
  type SuggestionsGridProps,
  type SuggestionsInlineProps,
  type SuggestionsProps,
} from "./suggestion";

// Task - Task lists with collapsible details
export {
  SimpleTask,
  Task,
  TaskContent,
  TaskItem,
  TaskItemFile,
  TaskList,
  TaskTrigger,
  type SimpleTaskProps,
  type TaskContentProps,
  type TaskItemFileProps,
  type TaskItemProps,
  type TaskListProps,
  type TaskProps,
  type TaskStatus,
  type TaskTriggerProps,
} from "./task";

// Loader - Loading indicators
export {
  Loader,
  LoaderCentered,
  LoaderDots,
  LoaderIcon,
  LoaderInline,
  LoaderPulse,
  type LoaderCenteredProps,
  type LoaderDotsProps,
  type LoaderIconProps,
  type LoaderInlineProps,
  type LoaderProps,
  type LoaderPulseProps,
} from "./loader";

// Image - AI-generated image display
export {
  Image,
  ImageGallery,
  ImageLightbox,
  ImageWithActions,
  ImageWithLoading,
  type GeneratedImageData,
  type ImageGalleryProps,
  type ImageLightboxProps,
  type ImageProps,
  type ImageWithActionsProps,
  type ImageWithLoadingProps,
} from "./image";
