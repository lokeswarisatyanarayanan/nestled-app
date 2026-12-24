export interface StartWording {
  boxTitle: string;
  boxText: string;
  paragraph: string;
  buttonLabel: string;
}

export function startWordingFor(youOwe: boolean, otherName: string): StartWording {
  if (youOwe) {
    return {
      boxTitle: `You owe ${otherName}`,
      boxText: 'Everything since you last settled.',
      paragraph: `Pay however you like, then tell ${otherName}. It clears once ${otherName} says yes.`,
      buttonLabel: `Tell ${otherName} it is paid`,
    };
  }
  return {
    boxTitle: `${otherName} owes you`,
    boxText: 'Everything since you last settled.',
    paragraph: `${otherName} can question any amount first. Once you both agree, it starts again from zero.`,
    buttonLabel: `Ask ${otherName}`,
  };
}

export interface AgreeWording {
  boxTitle: string;
  boxText: string;
  buttonLabel: string;
}

export function agreeWordingFor(youOwe: boolean, otherName: string): AgreeWording {
  if (youOwe) {
    return {
      boxTitle: `You owe ${otherName}`,
      boxText: 'Pay it however you like, outside the app.',
      buttonLabel: 'Yes, agreed',
    };
  }
  return {
    boxTitle: `${otherName} says this is paid`,
    boxText: 'Say yes once you have it.',
    buttonLabel: 'Yes, I have it',
  };
}
