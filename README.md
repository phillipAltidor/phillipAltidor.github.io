# My portfolio website, built by seven AI agents

I'm Phillip Altidor. I set up a team of seven AI agents in Claude Code, and it built, tested and published [my portfolio website](https://phillipaltidor.github.io). This repository holds the website and the agents' instructions.

One AI doing everything can miss its own mistakes. So each agent has one job and only the tools it needs. I approve the plan and the final result.

## How a job runs

I start a job with one command, [`/factory`](ai-agent-team/skills/factory/SKILL.md). The navy boxes are my steps.

```mermaid
flowchart TD
    ask["I describe the job"] --> branch["New branch from main"]
    branch --> spec["Spec writer writes the plan"]
    spec --> approve["I approve the plan"]
    approve --> build["Builder builds it"]
    build --> test{"Tester: does it match the plan?"}
    test -->|PASS| code["Code reviewer"]
    test -->|PASS| security["Security reviewer"]
    test -->|PASS| design["Design reviewer"]
    code --> result{"Did every reviewer pass it?"}
    security --> result
    design --> result
    test -->|FAIL| rounds{"Two rounds of fixes used?"}
    result -->|CHANGES| rounds
    rounds -->|No| build
    rounds -->|Yes| stop["Stop and tell me what is still wrong"]
    result -->|PASS| save["Save the reports and commit"]
    save --> accept["I approve the result"]
    accept --> merge["Merge into main"]
    merge -.->|Only when I say so| publish["Publisher"]
    classDef me fill:#11284A,stroke:#11284A,color:#FFFFFF
    class ask,approve,accept me
```

- If the spec writer has questions, I answer them before the plan is finished.
- The three reviewers work at the same time. The design reviewer is skipped when nothing visible changes.
- Every fix goes back through the tester. There are at most two rounds of fixes for the whole job.
- If a reviewer says the plan causes a problem, I decide whether to change it.
- The publisher isn't part of the build. Until I tell it to publish, it only runs checks and shows me what would go out.

## The team

| Agent | Job | Tools | Limits |
|---|---|---|---|
| [Spec writer](ai-agent-team/agents/spec-writer.md) | Turns my request into small, testable tasks | Read, search | Asks when something is unclear |
| [Builder](ai-agent-team/agents/builder.md) | Builds the approved plan | Read, search, write, edit | Can't mark its own work as tested |
| [Tester](ai-agent-team/agents/tester.md) | Checks the work against the plan | Read, search, run commands | Reports problems, never fixes them |
| [Code reviewer](ai-agent-team/agents/code-reviewer.md) | Checks that the code is clear and simple | Read, search | Never changes files |
| [Security reviewer](ai-agent-team/agents/security-reviewer.md) | Looks for private details and security problems | Read, search | Never changes files |
| [Design reviewer](ai-agent-team/agents/design-reviewer.md) | Checks how the page looks and reads | Read, search | No pass if screenshots are missing |
| [Publisher](ai-agent-team/agents/publisher.md) | Publishes finished work to GitHub | Read, search, run commands | Runs only when I say so, never force pushes |

Each agent's file sets its tools. The limits are written instructions.

## The principles I followed

**1. Agree on the plan before building.** The Contact page plan listed the exact words, sizes and checks. It said building would start only [after I approved it](ai-agent-team/examples/reports/contact-page.md?plain=1#L211).

**2. Give each agent only the tools it needs.** The builder has no browser and can't run commands. It reported the Contact page as ["built, not verified"](ai-agent-team/examples/reports/contact-page.md?plain=1#L217) and left the checking to the tester.

**3. Let someone else check the work.** My project case studies passed the tester. Then the design reviewer saw that they [started at different heights](ai-agent-team/examples/reports/projects-page.md?plain=1#L1068-L1079). The builder fixed it, and the tester [confirmed that all three matched](ai-agent-team/examples/reports/projects-page.md?plain=1#L1176).

**4. Ask for evidence.** The design reviewer saw no visible problem on the first Contact page, but still [asked for changes](ai-agent-team/examples/reports/contact-page.md?plain=1#L387-L401) because screenshots were missing. The tester [added 11](ai-agent-team/examples/reports/contact-page.md?plain=1#L423), and then the page [passed](ai-agent-team/examples/reports/contact-page.md?plain=1#L456-L458).

**5. Keep the decisions with me.** The design reviewer found that my plan put a large picture [ahead of the Northbridge story](ai-agent-team/examples/reports/projects-page.md?plain=1#L1318-L1323). It said the plan had to change, and I chose to [move the picture below the text](ai-agent-team/examples/specs/projects_page.md?plain=1#L3).

**6. Keep private details private.** The security reviewer warned that my reports showed my computer's username, and said to [replace those paths](ai-agent-team/examples/reports/contact-page.md?plain=1#L989) before making the reports public. That is done in the copies here.

## Look inside

- [Agent instructions](ai-agent-team/agents)
- [The /factory steps](ai-agent-team/skills/factory/SKILL.md)
- Projects page: [plan](ai-agent-team/examples/specs/projects_page.md) and [reports](ai-agent-team/examples/reports/projects-page.md)
- Contact page: [plan](ai-agent-team/examples/specs/contact_page.md) and [reports](ai-agent-team/examples/reports/contact-page.md)

The plans and reports are records from when I built those pages, so some details have changed since. I shortened the file paths in the reports to remove private details, and changed nothing else. They mention some files and skills that aren't in this repository.

The Northbridge student data is made up, and the campus photo is AI-generated.
