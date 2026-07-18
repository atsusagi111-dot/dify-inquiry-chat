export type Sender = 'ai' | 'user';

export interface Message {
  id: string;
  sender: Sender;
  text: string;
  /** Created timestamp (ms). Useful for future history persistence. */
  createdAt: number;
}

export interface ExampleQuestion {
  /** Display label shown on the chip */
  label: string;
  /** The actual text sent when the chip is tapped */
  text: string;
}
