// ✅ 1. ADD THIS AT THE TOP

export type AgentResponse = {
  text?: string;
  messages?: string[]; // ✅ ADD THIS
  quickReplies?: {
    label: string;
    action: string;
  }[];
  components?: 'feedback'[];
};

// ✅ 2. UPDATE FUNCTION
export async function sendMessage(
  message: string,
  userType: string
): Promise<AgentResponse> {
  await new Promise((r) => setTimeout(r, 600));

  const lower = message.toLowerCase();

  if (lower.includes('medication') || lower.includes('medicine')) {
    return {
      text: 'The SiSU Health machine is a screening medical device and I am here to help you understand your results. For information about medication you should consult a health professional',
    };
  }

  if (lower.includes('diagnosis') || lower.includes('diagnose')) {
    return {
      text: 'The SiSU Health machine is a screening medical device and I am here to help you understand your results. For diagnosis you should consult a health professional',
    };
  }

  if (
    lower.includes('heart rate') ||
    lower.includes('body fat') ||
    lower.includes('cholesterol') ||
    lower.includes('weight')
  ) {
    return {
      text: 'To ensure the information I provide is safe to follow I am being extensively trained in each of the health metrics in your results. As I am still in beta stage I cannot yet talk to you about your result for this health metric',
    };
  }

  if (
    lower.includes('complaint') ||
    lower.includes('problem') ||
    lower.includes('issue')
  ) {
    return {
      text: 'I am here to help you understand your health results. To report an issue or complaint visit www.sisuhealthgroup.com/support',
    };
  }

  if (!message.startsWith('bp_') && !message.startsWith('d_')) {
    return {
      text: 'I am here to help you understand your health results',
    };
  }

  if (userType === 'bp_high') {
    if (message === 'bp_next_steps') {
      return {
        messages: [
          'Great. Based on these results the most important next action is for you to see a GP or health professional.',
          'Do you have a GP you see regularly and are they already treating you for high Blood Pressure?',
        ],
        quickReplies: [
          { label: 'not seeing a GP', action: 'bp_no_gp' },
          {
            label: 'seeing a GP but not being treated',
            action: 'bp_gp_not_treated',
          },
          {
            label: 'I’m currently being tested for high blood pressure',
            action: 'bp_testing',
          },
        ],
      };
    }

    if (message === 'bp_no_gp') {
      return {
        messages: [
          'Well then that’s where we should start. Getting your blood pressure checked with a SiSU Health Station was a great first step, but now you know your blood pressure is high it is important to get some professional diagnosis',
          'But I can still help you through the process if you need some guidance?',
        ],
        quickReplies: [
          {
            label:
              'I don’t really know where to start because I never go to the doctor',
            action: 'bp_no_experience',
          },
          {
            label: 'What can I expect from my appointment?',
            action: 'bp_expectations',
          },
        ],
      };
    }

    if (message === 'bp_no_experience') {
      return {
        messages: [
          'That’s totally understandable. A lot of people avoid going to the doctor because they are unsure about the process. But it is always better to know.',
          'It is totally normal to just book a general check-up with a doctor even if you don’t have specific concerns.',
          'That being said, if you haven’t been in a while it could be a great idea to get a full health check up. This could include vital checks, a physical examination, and ordering of screening tests as appropriate.',
        ],
        components: ['feedback'],
      };
    }
  }

  // -------------------------
  // DIABETES FLOW
  // -------------------------
  if (userType === 'diabetes_high') {
    if (lower.includes('hi') || lower.includes('start')) {
      return {
        text: 'Based on your responses, you have a higher risk of developing type 2 diabetes. This doesn’t mean you have diabetes, but it’s something to pay attention to.',
        quickReplies: [
          'What does this mean?',
          'What can I change?',
          'What should I focus on?',
        ],
        ui: { showFeedback: true },
      };
    }

    if (lower.includes('what does this mean')) {
      return {
        text: 'This score estimates your future risk of developing diabetes. It doesn’t diagnose anything, but it highlights areas to pay attention to.',
        quickReplies: [
          'What can I change?',
          'Should I see a GP?',
          'What factors affect this?',
        ],
        ui: { showFeedback: true },
      };
    }

    if (lower.includes('what can i change')) {
      return {
        text: 'The biggest areas you can influence are things like weight, activity, and diet. Making changes here can significantly reduce your risk over time.',
        quickReplies: [
          'How does that reduce risk?',
          'What should I focus on first?',
          'Should I see a GP?',
        ],
        ui: { showFeedback: true },
      };
    }
  }

  if (message === 'bp_expectations') {
    return {
      text: 'This is a demo prototype and you are at the end of this user journey',
      components: ['feedback'],
    };
  }

  // ✅ fallback

  return {
    text: `This is a demo response for: "${message}"`,
  };
}
