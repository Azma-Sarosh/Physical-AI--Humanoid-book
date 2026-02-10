/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  tutorialSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Fundamentals',
      items: [
        'fundamentals/introduction-to-physical-ai',
        'fundamentals/robotics-basics',
        'fundamentals/sensors-and-actuators',
      ],
    },
    {
      type: 'category',
      label: 'Humanoid Robotics',
      items: [
        'humanoid/design-principles',
        'humanoid/locomotion',
        'humanoid/manipulation',
      ],
    },
    {
      type: 'category',
      label: 'AI Integration',
      items: [
        'ai/perception',
        'ai/decision-making',
        'ai/learning-systems',
      ],
    },
    {
      type: 'category',
      label: 'AI Agents',
      items: [
        'ai-agents/introduction-to-agents',
        'ai-agents/agent-architectures',
        'ai-agents/agent-reasoning',
        'ai-agents/agent-planning',
        'ai-agents/agent-learning',
        'ai-agents/agent-communication',
        'ai-agents/agent-cooperation',
        'ai-agents/multi-agent-systems',
        'ai-agents/agent-environments',
        'ai-agents/agent-applications',
      ],
    },
  ],
};

module.exports = sidebars;
