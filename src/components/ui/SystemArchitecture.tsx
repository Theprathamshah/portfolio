import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ClientIcon = () => (
  <svg className="w-5 h-5 text-retro-black/80 dark:text-white/80" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const APIGatewayIcon = () => (
  <svg className="w-5 h-5 text-purple-500 dark:text-purple-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="8" rx="2" />
    <rect x="2" y="14" width="20" height="8" rx="2" />
    <path d="M6 6h.01M18 6h.01M6 18h.01M18 18h.01" />
  </svg>
);

const LambdaIcon = () => (
  <svg className="w-5 h-5 text-orange-500 dark:text-orange-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 4h5L14.5 16.5M14.5 16.5L19 20M14.5 16.5L8 12.5" />
  </svg>
);

const RedisIcon = () => (
  <svg className="w-5 h-5 text-red-500 dark:text-red-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 14c0 2 8 2 8 2s8 0 8-2M4 9c0 2 8 2 8 2s8 0 8-2" />
    <ellipse cx="12" cy="5" rx="8" ry="3" />
  </svg>
);

const SQSIcon = () => (
  <svg className="w-5 h-5 text-pink-500 dark:text-pink-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="6" height="6" rx="1" />
    <rect x="15" y="3" width="6" height="6" rx="1" />
    <rect x="9" y="15" width="6" height="6" rx="1" />
    <path d="M9 6h6M12 9v6" />
  </svg>
);

const EventBridgeIcon = () => (
  <svg className="w-5 h-5 text-purple-500 dark:text-purple-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3" />
    <circle cx="5" cy="5" r="2" />
    <circle cx="19" cy="5" r="2" />
    <circle cx="5" cy="19" r="2" />
    <circle cx="19" cy="19" r="2" />
    <path d="M7 7l3.5 3.5M17 7l-3.5 3.5M7 17l3.5-3.5M17 17l-3.5-3.5" />
  </svg>
);

const DatabaseIcon = () => (
  <svg className="w-5 h-5 text-blue-500 dark:text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="12" cy="6" rx="8" ry="3" />
    <path d="M4 6v6c0 1.66 3.58 3 8 3s8-1.34 8-3V6" />
    <path d="M4 12v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
  </svg>
);

const S3Icon = () => (
  <svg className="w-5 h-5 text-emerald-500 dark:text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="12" cy="5" rx="9" ry="3" />
    <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
  </svg>
);

const MonitoringIcon = () => (
  <svg className="w-5 h-5 text-teal-500 dark:text-teal-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 3v18h18" />
    <path d="M18.7 8l-5.1 5.2-2.8-2.7L7 14.3" />
  </svg>
);

const CloudWatchIcon = () => (
  <svg className="w-5 h-5 text-orange-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6l4 2" />
  </svg>
);

type FlowId = 'all' | 'receipt-api' | 'rms-stock';

const flows: Record<FlowId, { label: string; nodes: string[]; summary: string }> = {
  all: {
    label: 'Full System',
    nodes: ['client', 'api-gateway', 'lambda', 'redis', 'sqs', 'eventbridge', 'mysql', 's3', 'monitoring', 'cloudwatch'],
    summary: 'Production topology for Wickes inventory: Lambda services, batched MySQL writes, and EventBridge/SQS fan-out. Pick a flow or tap a node for detail.',
  },
  'receipt-api': {
    label: 'Receipt API',
    nodes: ['client', 'api-gateway', 'lambda', 'mysql', 'eventbridge'],
    summary: 'Receipt API Flow: Batched MySQL queries + atomic txns + batched EventBridge cut Lambda latency 30x (30s → 1s).',
  },
  'rms-stock': {
    label: 'RMS & Stock Master',
    nodes: ['client', 'api-gateway', 'lambda', 'redis', 'sqs', 's3', 'monitoring', 'cloudwatch'],
    summary: 'RMS & Stock Master Flow: 100K+ daily order txns, SQS DLQ retries, Step Functions orchestration & 99.9% SLA monitoring.',
  },
};

interface NodeProps {
  id: string;
  name: string;
  subText: string;
  left: string;
  top: string;
  hoverShadowClass: string;
  icon: React.ReactNode;
  active: boolean;
  dimmed: boolean;
  onInspect: (id: string) => void;
  onHoverEnd: () => void;
  floatDelay: number;
}

const Node = ({
  id,
  name,
  subText,
  left,
  top,
  hoverShadowClass,
  icon,
  active,
  dimmed,
  onInspect,
  onHoverEnd,
  floatDelay,
}: NodeProps) => (
  <motion.button
    type="button"
    style={{ left, top }}
    className={`absolute w-[15%] max-w-[110px] aspect-[1.15] z-10 focus:outline-none transition-opacity duration-300 ${
      dimmed ? 'opacity-30' : 'opacity-100'
    }`}
    onMouseEnter={() => onInspect(id)}
    onMouseLeave={onHoverEnd}
    onFocus={() => onInspect(id)}
    onClick={() => onInspect(id)}
    aria-label={`${name}: ${subText}`}
    aria-pressed={active}
    animate={{ y: [0, -5, 0] }}
    transition={{
      duration: 5,
      repeat: Infinity,
      ease: 'easeInOut',
      delay: floatDelay,
    }}
    whileHover={{ y: -7 }}
  >
    <div
      className={`w-full h-full glass-card flex flex-col items-center justify-center p-2 text-center cursor-pointer transition-all duration-300 relative select-none ${
        active
          ? `border-retro-orange/70 scale-[1.03] shadow-lg ${hoverShadowClass}`
          : 'hover:border-retro-orange/30 shadow-md'
      }`}
    >
      <div className="p-1 rounded-lg bg-retro-black/5 dark:bg-white/5 mb-1 border border-retro-black/5 dark:border-white/5">
        {icon}
      </div>
      <div className="text-[9px] md:text-[10px] font-extrabold text-retro-black dark:text-white leading-tight">
        {name}
      </div>
      <div className="text-[7px] md:text-[8px] text-retro-gray/80 dark:text-white/60 leading-none mt-0.5 font-medium truncate w-full">
        {subText}
      </div>
    </div>
  </motion.button>
);

export const SystemArchitecture = () => {
  const [activeFlow, setActiveFlow] = useState<FlowId>('all');
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const activeNode = hoveredNode ?? selectedNode;

  const nodes = [
    {
      id: 'client',
      name: 'Client',
      subText: 'Orders & Receipts',
      left: '4%',
      top: '38%',
      hoverShadowClass: 'shadow-white/5',
      icon: <ClientIcon />,
      floatDelay: 0,
      details: 'Client: Retail & SaaS traffic generating 100,000+ daily replenishment and receipt requests.',
    },
    {
      id: 'api-gateway',
      name: 'API Gateway',
      subText: 'IAM / Auth',
      left: '22%',
      top: '38%',
      hoverShadowClass: 'shadow-purple-500/10',
      icon: <APIGatewayIcon />,
      floatDelay: 0.5,
      details: 'API Gateway & IAM: Route forwarding, throttling, and scoped request authentication.',
    },
    {
      id: 'lambda',
      name: 'AWS Lambda',
      subText: 'Java / Spring',
      left: '40%',
      top: '38%',
      hoverShadowClass: 'shadow-orange-500/10',
      icon: <LambdaIcon />,
      floatDelay: 1,
      details: 'AWS Lambda: Optimized receipt-processing API from 30s to 1s (30x) via batched queries & atomic txns.',
    },
    {
      id: 'redis',
      name: 'Redis',
      subText: 'Low-Latency Cache',
      left: '40%',
      top: '68%',
      hoverShadowClass: 'shadow-red-500/10',
      icon: <RedisIcon />,
      floatDelay: 1.5,
      details: 'Redis Cache: Caches hot inventory lookups and metadata to keep p99 response times sub-second.',
    },
    {
      id: 'sqs',
      name: 'Amazon SQS',
      subText: 'DLQ / Backoff',
      left: '58%',
      top: '12%',
      hoverShadowClass: 'shadow-pink-500/10',
      icon: <SQSIcon />,
      floatDelay: 2,
      details: 'Amazon SQS: Buffers async workloads with Dead Letter Queues and exponential backoff retries.',
    },
    {
      id: 'eventbridge',
      name: 'EventBridge',
      subText: 'Batched Bus',
      left: '58%',
      top: '42%',
      hoverShadowClass: 'shadow-purple-500/10',
      icon: <EventBridgeIcon />,
      floatDelay: 2.5,
      details: 'EventBridge: Batched event routing synchronizing Stock Master inventory across downstream services.',
    },
    {
      id: 'mysql',
      name: 'MySQL / RDS',
      subText: 'Batched Txns',
      left: '76%',
      top: '12%',
      hoverShadowClass: 'shadow-blue-500/10',
      icon: <DatabaseIcon />,
      floatDelay: 3,
      details: 'MySQL / PostgreSQL: Transactional storage using batched queries and atomic commits for data consistency.',
    },
    {
      id: 's3',
      name: 'Amazon S3',
      subText: 'Step Functions',
      left: '76%',
      top: '42%',
      hoverShadowClass: 'shadow-emerald-500/10',
      icon: <S3Icon />,
      floatDelay: 3.5,
      details: 'Amazon S3 & Step Functions: Durable payloads and orchestrated workflows for 50K+ daily product updates.',
    },
    {
      id: 'monitoring',
      name: 'Dep. Graph',
      subText: '50K+ Updates',
      left: '58%',
      top: '72%',
      hoverShadowClass: 'shadow-teal-500/10',
      icon: <MonitoringIcon />,
      floatDelay: 4,
      details: 'Graph Dependency Monitor: Visualizes event-driven metadata pipelines across 50,000+ daily product updates.',
    },
    {
      id: 'cloudwatch',
      name: 'CloudWatch',
      subText: 'Alerting & Ops',
      left: '76%',
      top: '72%',
      hoverShadowClass: 'shadow-orange-500/10',
      icon: <CloudWatchIcon />,
      floatDelay: 4.5,
      details: 'CloudWatch & Incident Ops: Real-time alerting supporting 99.9% SLA and 30% faster P1/P2 MTTR.',
    },
  ];

  const allowedNodes = flows[activeFlow].nodes;
  const activeDetails = activeNode
    ? nodes.find((n) => n.id === activeNode)?.details
    : flows[activeFlow].summary;

  return (
    <div className="w-full relative bg-white dark:bg-retro-black border border-retro-black/[0.08] dark:border-white/[0.08] rounded-[24px] shadow-[0_8px_32px_rgba(0,0,0,0.04)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.25)] p-5 md:p-6 flex flex-col justify-between aspect-[1.45] min-h-[400px] md:min-h-[440px] select-none z-10">
      <style>{`
        @keyframes flow {
          to {
            stroke-dashoffset: -16;
          }
        }
        .flowing-line {
          stroke-dasharray: 4, 8;
          animation: flow 1.8s linear infinite;
        }
      `}</style>

      {/* Header Bar + Flow Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-retro-black/5 dark:border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-retro-orange/20 flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-retro-orange animate-ping" />
          </div>
          <span className="text-[10px] md:text-xs font-bold text-retro-black dark:text-white uppercase tracking-wider">
            Production Architecture
          </span>
        </div>

        <div className="flex items-center gap-1 flex-wrap">
          {(Object.keys(flows) as FlowId[]).map((flowKey) => (
            <button
              key={flowKey}
              type="button"
              onClick={() => {
                setActiveFlow(flowKey);
                setSelectedNode(null);
              }}
              className={`px-2.5 py-1 rounded-full text-[9px] md:text-[10px] font-bold transition-colors cursor-pointer ${
                activeFlow === flowKey
                  ? 'bg-retro-orange text-white'
                  : 'bg-retro-black/5 dark:bg-white/5 text-retro-gray dark:text-white/60 hover:text-retro-orange'
              }`}
            >
              {flows[flowKey].label}
            </button>
          ))}
        </div>
      </div>

      {/* SVG Canvas Flow lines */}
      <div className="flex-1 relative w-full h-full min-h-[250px] md:min-h-[295px] mt-4">
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M 11.5 45.5 L 22 45.5" stroke="currentColor" className="text-retro-black/[0.08] dark:text-white/[0.03]" strokeWidth="1.5" fill="none" />
          <path d="M 11.5 45.5 L 22 45.5" stroke="#ff6b35" strokeWidth="1.5" fill="none" className="flowing-line" />

          <path d="M 29.5 45.5 L 40 45.5" stroke="currentColor" className="text-retro-black/[0.08] dark:text-white/[0.03]" strokeWidth="1.5" fill="none" />
          <path d="M 29.5 45.5 L 40 45.5" stroke="#ff6b35" strokeWidth="1.5" fill="none" className="flowing-line" style={{ animationDelay: '0.4s' }} />

          <path d="M 47.5 50.5 L 47.5 68" stroke="currentColor" className="text-retro-black/[0.08] dark:text-white/[0.03]" strokeWidth="1.5" fill="none" />
          <path d="M 47.5 50.5 L 47.5 68" stroke="#ef4444" strokeWidth="1.5" fill="none" className="flowing-line" style={{ animationDelay: '0.2s' }} />

          <path d="M 47.5 45.5 C 50.5 45.5, 52 19.5, 58 19.5" stroke="currentColor" className="text-retro-black/[0.08] dark:text-white/[0.03]" strokeWidth="1.5" fill="none" />
          <path d="M 47.5 45.5 C 50.5 45.5, 52 19.5, 58 19.5" stroke="#ec4899" strokeWidth="1.5" fill="none" className="flowing-line" style={{ animationDelay: '0.6s' }} />

          <path d="M 47.5 45.5 C 50.5 45.5, 52 49.5, 58 49.5" stroke="currentColor" className="text-retro-black/[0.08] dark:text-white/[0.03]" strokeWidth="1.5" fill="none" />
          <path d="M 47.5 45.5 C 50.5 45.5, 52 49.5, 58 49.5" stroke="#a78bfa" strokeWidth="1.5" fill="none" className="flowing-line" style={{ animationDelay: '0.8s' }} />

          <path d="M 65.5 19.5 L 76 19.5" stroke="currentColor" className="text-retro-black/[0.08] dark:text-white/[0.03]" strokeWidth="1.5" fill="none" />
          <path d="M 65.5 19.5 L 76 19.5" stroke="#3b82f6" strokeWidth="1.5" fill="none" className="flowing-line" style={{ animationDelay: '1.2s' }} />

          <path d="M 65.5 49.5 L 76 49.5" stroke="currentColor" className="text-retro-black/[0.08] dark:text-white/[0.03]" strokeWidth="1.5" fill="none" />
          <path d="M 65.5 49.5 L 76 49.5" stroke="#10b981" strokeWidth="1.5" fill="none" className="flowing-line" style={{ animationDelay: '1.4s' }} />

          <path d="M 47.5 75.5 C 50.5 75.5, 52 79.5, 58 79.5" stroke="currentColor" className="text-retro-black/[0.08] dark:text-white/[0.03]" strokeWidth="1.5" fill="none" />
          <path d="M 47.5 75.5 C 50.5 75.5, 52 79.5, 58 79.5" stroke="#14b8a6" strokeWidth="1.5" fill="none" className="flowing-line" style={{ animationDelay: '1.6s' }} />

          <path d="M 83.5 19.5 C 83.5 25, 83.5 70, 83.5 72" stroke="currentColor" className="text-retro-black/[0.08] dark:text-white/[0.03]" strokeWidth="1.5" fill="none" />
          <path d="M 83.5 19.5 C 83.5 25, 83.5 70, 83.5 72" stroke="#f97316" strokeWidth="1.5" fill="none" className="flowing-line" style={{ animationDelay: '1s' }} />

          <path d="M 83.5 49.5 L 83.5 72" stroke="currentColor" className="text-retro-black/[0.08] dark:text-white/[0.03]" strokeWidth="1.5" fill="none" />
          <path d="M 83.5 49.5 L 83.5 72" stroke="#f97316" strokeWidth="1.5" fill="none" className="flowing-line" style={{ animationDelay: '0.5s' }} />
        </svg>

        {nodes.map((node) => (
          <Node
            key={node.id}
            id={node.id}
            name={node.name}
            subText={node.subText}
            left={node.left}
            top={node.top}
            hoverShadowClass={node.hoverShadowClass}
            icon={node.icon}
            active={activeNode === node.id}
            dimmed={!allowedNodes.includes(node.id)}
            onInspect={(id) => {
              setSelectedNode(id);
              setHoveredNode(id);
            }}
            onHoverEnd={() => setHoveredNode(null)}
            floatDelay={node.floatDelay}
          />
        ))}
      </div>

      {/* Docs tooltip block */}
      <div className="min-h-[48px] border-t border-retro-black/5 dark:border-white/5 pt-3 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.p
            key={activeNode ?? activeFlow}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="text-[10px] md:text-xs text-retro-gray dark:text-white/80 text-center font-medium max-w-[94%]"
          >
            {activeDetails}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
};
