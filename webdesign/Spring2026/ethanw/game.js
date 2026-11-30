const textElement = document.getElementById('text')
const optionButtonsElement = document.getElementById('option-buttons')

let state = {}

function startGame() {
  state = {}
  showTextNode(1)
}

function showTextNode(textNodeIndex) {
  const textNode = textNodes.find(textNode => textNode.id === textNodeIndex)
  textElement.innerText = textNode.text
  while (optionButtonsElement.firstChild) {
    optionButtonsElement.removeChild(optionButtonsElement.firstChild)
  }

  textNode.options.forEach(option => {
    if (showOption(option)) {
      const button = document.createElement('button')
      button.innerText = option.text
      button.classList.add('btn')
      button.addEventListener('click', () => selectOption(option))
      optionButtonsElement.appendChild(button)
    }
  })
}

function showOption(option) {
  return option.requiredState == null || option.requiredState(state)
}

function selectOption(option) {
  const nextTextNodeId = option.nextText
  if (nextTextNodeId <= 0) {
    return startGame()
  }
  state = Object.assign(state, option.setState)
  showTextNode(nextTextNodeId)
}

const textNodes = [
    {
        id: 1,
        text: "You're Sybilla Righton Masters in colonial Pennsylvania. You want to obtain a patent for your corn cleaning and curing technique. You stand behold the Pennsylvania county court. What will you do?",
        options: [
            {
                text:"Ask to obtain a patent",
                setState: { blueGoo: true},
                nextText: 2
            },
            {
                text:"Give the county court memebers gifts",
                nextText: 10
            }
            ]
    },
    {
        id: 2,
        text: "You proceed to ask for a patent under your name, however, the members of the county court immediately reject your proposal due to coveture.",
        options: [
            {
                text: "WHAT",
                requiredState: (currentState) => currentState.blueGoo,
                setState: { blueGoo: false, sword: true },
                nextText: 1
            }
            ]
    },
    {
        id: 10,
        text: "You decided to bring tobacco as a form of gift to each of the county court members!",
        options: [
            {
                text: 'Take the opportunity to propose your patent idea!',
                nextText: 11
            }
            ]
    },
    {
        id: 11,
        text: "As they begin to smoke the tobacco, you begin to propose your ideas for your own patent. However, they reject your propsal.",
        options: [
            {
                text: 'WHY',
                nextText: 12
            }
            ]
    },
    {
        id: 12,
        text: "The members then begin to explain that either way, you're a women in this colonial society, whih was not socially accepted to patents, and by coveture, you can't obtain a patent.",
        options: [
            {
                text: 'Awh man',
                nextText: 1
            }
            ]
    },
  {
    id: 700000,
    text: '',
    options: [
      {
        text: 'Try to run',
        nextText: 8
      },
      {
        text: 'Attack it with your sword',
        requiredState: (currentState) => currentState.sword,
        nextText: 9
      },
      {
        text: 'Hide behind your shield',
        requiredState: (currentState) => currentState.shield,
        nextText: 10
      },
      {
        text: 'Throw the blue goo at it',
        requiredState: (currentState) => currentState.blueGoo,
        nextText: 11
      }
    ]
  },
  {
    id: 1100,
    text: 'Your attempts to run are in vain and the monster easily catches.',
    options: [
      {
        text: 'Restart',
        nextText: -1
      }
    ]
  },
  {
    id: 999,
    text: 'You foolishly thought this monster could be slain with a single sword.',
    options: [
      {
        text: 'Restart',
        nextText: -1
      }
    ]
  },
  {
    id: 100000,
    text: 'The monster laughed as you hid behind your shield and ate you.',
    options: [
      {
        text: 'Restart',
        nextText: -1
      }
    ]
  },
  {
    id: 1100000,
    text: '',
    options: [
      {
        text: '',
        nextText: -1
      }
    ]
  }
]

startGame()
