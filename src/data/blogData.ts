export type BlogBlock =
  | { type: 'heading'; text: string }
  | { type: 'subheading'; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'quote'; text: string; attribution?: string }
  | { type: 'formula'; label?: string; lines: string[] }
  | {
      type: 'callout';
      title: string;
      tone: 'amber' | 'sky' | 'emerald';
      items: { label: string; detail: string }[];
    }
  | {
      type: 'list';
      ordered?: boolean;
      items: { title?: string; text: string; sublines?: string[] }[];
    }
  | {
      type: 'lineage';
      items: { model: string; philosophy: string }[];
    }
  | {
      type: 'image';
      src: string;
      alt: string;
      caption: string;
    };

export interface BlogPost {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  readTime: string;
  category: string;
  coverImage: string;
  coverAlt: string;
  tags: string[];
  excerpt: string;
  blocks: BlogBlock[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'why-attention-is-all-you-need-changed-ai',
    title: 'Why “Attention Is All You Need” Completely Changed AI',
    subtitle:
      'From vanishing RNN memory and sequential bottlenecks to O(1) differentiable memory systems.',
    date: 'Dec 2026',
    readTime: '5 min read',
    category: 'Deep Learning · Paper Notes',
    coverImage: '/blog/attention-cover.jpg',
    coverAlt:
      'Comparison between a fading sequential RNN chain and a fully connected Transformer self-attention graph',
    tags: [
      'LLMarchitecture',
      'Transformers',
      'RNN',
      'LSTM',
      'NLP',
      'AI',
      'GenerativeAI',
      'AgenticAI',
      'MachineLearning',
    ],
    excerpt:
      'Today I finally understood why the Transformer paper completely changed AI. The brilliance wasn’t just the architecture—it was solving how a model remembers information from far away in a sentence.',
    blocks: [
      {
        type: 'paragraph',
        text: 'Today I finally understood why the paper “Attention Is All You Need” completely changed AI. The brilliance wasn’t just the architecture. It was solving one of the biggest problems in Deep Learning:',
      },
      {
        type: 'quote',
        text: '“How can a model remember information from far away in a sentence?”',
      },
      {
        type: 'heading',
        text: '1. The Long-Range Memory Problem in RNNs',
      },
      {
        type: 'paragraph',
        text: 'Take this simple sentence:',
      },
      {
        type: 'formula',
        label: 'Example Sequence',
        lines: [
          '“Animals are scary, sometimes they bite.”',
          '',
          'RNN step-by-step propagation:',
          '  Animals  →  are  →  scary  →  sometimes  →  they',
        ],
      },
      {
        type: 'paragraph',
        text: 'To understand that “they” refers back to “Animals”, older Recurrent Neural Networks (RNNs) had to pass information step-by-step across every intermediate word. That created two huge bottlenecks:',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          {
            title: 'Vanishing Memory',
            text: 'Information decays exponentially with distance. If only 80% of the signal survives at every step:',
            sublines: [
              '0.8⁴ = 0.4096   →  Only ~40% survives after 4 words.',
              '0.8¹⁰⁰ ≈ 0.0000000002  →  After 100 words, the signal almost disappears.',
            ],
          },
          {
            title: 'Sequential Bottleneck',
            text: 'RNNs process tokens strictly one-by-one because each hidden state depends on the previous one:',
            sublines: [
              'h₁ → h₂ → h₃ → h₄ …',
              'hₜ = f(Wₕ hₜ₋₁ + Wₓ xₜ)',
              'Result: slow training, poor GPU utilization, and hard scaling. Models like LSTMs and GRUs improved memory, but the sequential bottleneck still remained.',
            ],
          },
        ],
      },
      {
        type: 'heading',
        text: '2. Then Came Attention: O(n) → O(1)',
      },
      {
        type: 'paragraph',
        text: 'The core idea of the Transformer was revolutionary:',
      },
      {
        type: 'quote',
        text: '“What if every token could directly look at every other token?”',
      },
      {
        type: 'paragraph',
        text: 'Instead of passing memory step-by-step, Transformers create direct relationships between all tokens simultaneously. So resolving “they → Animals” becomes a direct lookup, shrinking the maximum dependency path length from linear to constant:',
      },
      {
        type: 'formula',
        label: 'Path Length Complexity',
        lines: ['they  ──(direct lookup)──▶  Animals', 'Dependency path length:  O(n)  →  O(1)'],
      },
      {
        type: 'image',
        src: '/blog/attention-qkv-diagram.jpg',
        alt: 'Diagram illustrating Query, Key, Value projections and Multi-Head Self-Attention',
        caption:
          'Self-Attention projects each token into Query (Q), Key (K), and Value (V) vectors, computing pairwise affinities in parallel across multiple heads.',
      },
      {
        type: 'heading',
        text: '3. The Attention Equation & Multi-Head Intuition',
      },
      {
        type: 'paragraph',
        text: 'And THAT changed everything. The Transformer introduced the elegant scaled dot-product attention equation:',
      },
      {
        type: 'formula',
        label: 'Scaled Dot-Product Attention',
        lines: ['Attention(Q, K, V) = softmax( (Q Kᵀ) / √dₖ ) V'],
      },
      {
        type: 'callout',
        title: 'Breaking Down Q, K, and V',
        tone: 'sky',
        items: [
          {
            label: 'Query (Q)',
            detail: 'What am I looking for?',
          },
          {
            label: 'Key (K)',
            detail: 'What information do I contain?',
          },
          {
            label: 'Value (V)',
            detail: 'What information should I share?',
          },
          {
            label: 'QKᵀ & 1/√dₖ',
            detail:
              'QKᵀ computes similarity between tokens; the scaling factor 1/√dₖ stabilizes large dot products before softmax.',
          },
        ],
      },
      {
        type: 'paragraph',
        text: 'Multi-head attention runs this mechanism in parallel so different heads can specialize in grammar, pronouns, semantics, long-range relationships, and sentence structure:',
      },
      {
        type: 'formula',
        label: 'Multi-Head Specialization',
        lines: [
          'Head 1 (coreference):   they  →  Animals',
          'Head 2 (modifiers):     bite  →  scary',
        ],
      },
      {
        type: 'heading',
        text: '4. Differentiable Memory Systems & Scaling',
      },
      {
        type: 'paragraph',
        text: 'That’s why LLMs feel incredibly context-aware. The craziest realization for me: Transformers are basically differentiable memory systems. Every token connects to every other token through learnable attention scores.',
      },
      {
        type: 'callout',
        title: 'What That Unlocked',
        tone: 'emerald',
        items: [
          {
            label: 'Massive Parallelization',
            detail: 'All tokens in a sequence are processed simultaneously during training.',
          },
          {
            label: 'Long-Context Understanding',
            detail: 'Direct O(1) pathways preserve distant dependencies without exponential decay.',
          },
          {
            label: 'GPU-Efficient Training & Scale',
            detail: 'Matrix multiplications map cleanly to modern accelerators, enabling massive models.',
          },
        ],
      },
      {
        type: 'paragraph',
        text: 'And scaling eventually produced LLMs, reasoning systems, AI agents, code generation, and modern generative intelligence.',
      },
      {
        type: 'heading',
        text: '5. Different Philosophies, Same Foundation',
      },
      {
        type: 'paragraph',
        text: 'People think the AI race is about “which chatbot is smarter.” But after studying Transformers deeply, I realized all of them are descendants of one core breakthrough—fine-tuned on their own philosophies:',
      },
      {
        type: 'lineage',
        items: [
          { model: 'ChatGPT', philosophy: 'Conversational reasoning' },
          { model: 'Claude', philosophy: 'Long-context intelligence' },
          { model: 'Gemini', philosophy: 'Multimodal integration' },
          { model: 'DeepSeek', philosophy: 'Efficient reasoning models' },
          { model: 'Kimi', philosophy: 'Ultra-long context systems' },
          { model: 'Llama', philosophy: 'Open-source ecosystem explosion' },
        ],
      },
      {
        type: 'quote',
        text: 'The craziest part is that the Transformer paper was only ~8 pages long. One elegant mathematical idea changed the trajectory of AI forever.',
      },
    ],
  },
];
