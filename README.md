# Phillip Altidor: portfolio website

This is the code for [phillipaltidor.github.io](https://phillipaltidor.github.io). I'm an analyst focused on business systems, SQL and reporting, and I'm looking for business analyst, application support and implementation roles.

## Start here

| Page | What you'll find |
|---|---|
| [Projects](https://phillipaltidor.github.io/projects.html) | My project work, with Northbridge first |
| [Northbridge case study](https://phillipaltidor.github.io/northbridge.html) | How I turned a university's policies into 20+ automated rules |
| [Experience](https://phillipaltidor.github.io/experience.html) | Billing work, education and certificate |
| [Resume](https://phillipaltidor.github.io/Phillip_Altidor_Website_Resume.pdf) | One page, PDF |

The site is plain HTML, CSS and JavaScript, hosted on GitHub Pages.

## How I built it

I ran the website like a small software project. I described what I needed, approved a written plan before any building started, and had the result tested and reviewed against that plan before I accepted it.

The building, testing and reviewing were done by seven AI agents I set up in Claude Code. One AI doing everything can miss its own mistakes, so each agent has one job and only the tools it needs. The decisions stayed with me.

### How a job runs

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

### The team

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

### What the process caught

- **A gap in the plan.** The design reviewer found that my plan put a large picture [ahead of the Northbridge story](ai-agent-team/examples/reports/projects-page.md?plain=1#L1318-L1323). I chose to [move the picture below the text](ai-agent-team/examples/specs/projects_page.md?plain=1#L3).
- **A problem that testing missed.** The case studies passed the tester, then the design reviewer saw that they [started at different heights](ai-agent-team/examples/reports/projects-page.md?plain=1#L1068-L1079). After the fix, the tester [confirmed that all three matched](ai-agent-team/examples/reports/projects-page.md?plain=1#L1176).
- **Missing evidence.** The first Contact page looked fine, but the design reviewer [asked for changes](ai-agent-team/examples/reports/contact-page.md?plain=1#L387-L401) because there were no screenshots to prove it. It [passed](ai-agent-team/examples/reports/contact-page.md?plain=1#L456-L458) after the tester added them.
- **A private detail.** The security reviewer warned that my reports showed my computer's username, and said to [replace those paths](ai-agent-team/examples/reports/contact-page.md?plain=1#L989) before making them public. That is done in the copies here.

## Look inside

- [Agent instructions](ai-agent-team/agents)
- [The /factory steps](ai-agent-team/skills/factory/SKILL.md)
- Projects page: [plan](ai-agent-team/examples/specs/projects_page.md) and [reports](ai-agent-team/examples/reports/projects-page.md)
- Contact page: [plan](ai-agent-team/examples/specs/contact_page.md) and [reports](ai-agent-team/examples/reports/contact-page.md)

The plans and reports are records from when I built those pages, so some details have changed since. I shortened the file paths in the reports to remove private details, and changed nothing else. They mention some files and skills that aren't in this repository.

The Northbridge student data is made up, and the campus photo is AI-generated.
