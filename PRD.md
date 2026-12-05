# Product Requirements Document

## SmartProject AI

**Version:** 1.0  
**Product status:** Current implementation baseline

## 1. Product summary

SmartProject AI is a web application that helps college students discover project ideas suited to their skills, interests, preferred technologies, and experience level. It provides a searchable project library, ranked recommendations, project planning support, and an AI assistant. Administrators maintain the project catalogue and view basic usage totals.

## 2. Problem and opportunity

Students can struggle to choose a project that is both interesting and achievable. They may also be unsure how to break an idea into smaller tasks, select technologies, or begin learning unfamiliar skills. SmartProject AI helps students move from exploring ideas to choosing a project and planning an initial build.

## 3. Goals

- Help students find relevant, appropriately scoped academic project ideas.
- Make project requirements and expected outcomes easy to understand.
- Give students practical next steps through generated abstracts, modules, roadmaps, and chat guidance.
- Let students save promising ideas and return to them later.
- Give administrators a simple way to maintain the catalogue.

## 4. Users and roles

### Student

Creates an account, maintains a profile, browses projects, receives recommendations, saves ideas, and uses project planning tools.

### Guest

Browses the public project library and can use the project assistant. A guest’s chat is temporary and is not saved as an account conversation.

### Administrator

Views catalogue and usage totals, and creates, edits, or deletes project records. Student registration creates student accounts; administrator access must be provisioned separately.

## 5. Product scope

### Project discovery

- Browse the project catalogue without signing in.
- Search project titles, descriptions, and categories.
- Filter by category and difficulty.
- Open a project detail page with its description, abstract, objectives, difficulty, required skills, technologies, modules, estimated duration, learning roadmap, and expected outcomes.

### Student account and profile

- Register and sign in with email and password or Google sign-in.
- Store the password as a secure hash; use an authenticated session token for protected features.
- Maintain course, academic year, skills, programming languages, interests, preferred technologies, preferred difficulty, and preferred project domain.
- Update the profile at any time.

### Recommendations

- Generate up to five ranked project suggestions for a signed-in student.
- Use the student’s skills and programming languages, interests, preferred difficulty, and preferred technologies when ranking.
- Display each match score and matching skills; provide a short explanation of why the project may fit.
- Save recommendation runs to the student’s recommendation history.

The current scoring model weights skill overlap at **40%**, interest/category overlap at **30%**, difficulty fit at **20%**, and preferred technology overlap at **10%**. Projects with equal scores are sorted by title. The profile collects a preferred domain, but the current ranking model does not yet use it.

### Project planning and AI assistant

- Generate a project abstract, a set of implementation modules, and a step-by-step learning roadmap from a project record.
- Provide a chat assistant for questions about project ideas, technologies, modules, roadmaps, and development problems.
- Keep chat input to 2,000 characters and limit the submitted conversation history to the latest 10 messages.
- Use temporary demo responses for chat when the AI service is not configured. Other AI generation features require a configured AI service.
- Present AI output as guidance students should review and adapt for their coursework.

### Saved projects

- Allow signed-in students to save a project to a personal shortlist.
- List saved projects and let the student remove a saved item.

### Administration

- Show counts for registered students, catalogue projects, and recommendations, plus project counts by category.
- Create, edit, and delete project catalogue records.
- Restrict administration endpoints and pages to administrator accounts.

## 6. Primary user journeys

1. **Find a project:** A student creates an account, adds profile details, requests recommendations, reviews match explanations, and opens a project detail page.
2. **Plan a project:** The student reviews the project description and uses AI tools to draft an abstract, modules, or roadmap, or asks the assistant for guidance.
3. **Return to an idea:** The student saves a project and later opens or removes it from their shortlist.
4. **Maintain the catalogue:** An administrator signs in, reviews the dashboard, and adds or updates project records.

## 7. Functional requirements and acceptance criteria

- **FR-1 Authentication:** Students can register and sign in using supported methods. Invalid input or credentials produce a clear error. Protected pages require a valid token.
- **FR-2 Profile:** A student can view and update their own profile. Invalid list values or difficulty choices are rejected with a useful message.
- **FR-3 Catalogue:** Guests and signed-in users can search, filter, paginate through, and view project records. Missing project IDs return a not-found response.
- **FR-4 Recommendations:** A signed-in student receives no more than five ordered results with a score and matching skills. A recommendation run is recorded in history.
- **FR-5 Planning:** A signed-in student can request an abstract, modules, or roadmap for a catalogue project. AI failures are reported without losing the project page.
- **FR-6 Assistant:** A visitor can submit a valid chat message and see a reply or a clear service error. Demo chat is identified as demo output.
- **FR-7 Saved list:** A signed-in student can save a catalogue project, view saved items, and remove an item.
- **FR-8 Administration:** Only administrators can view dashboard data or change project records. Successful changes are reflected in the catalogue.

## 8. Non-functional requirements

- Store application data in MongoDB and validate API input before processing it.
- Hash passwords, protect authenticated routes, set security headers, and apply API rate limits.
- Keep API keys and database credentials on the server; expose only frontend configuration that is safe for browser use.
- Keep core discovery and catalogue browsing usable when AI is unavailable.
- Provide clear loading, empty, success, and error states across major workflows.
- Support common desktop and mobile browser sizes and keyboard-accessible form controls.

## 9. Success measures

Track the following product measures:

- Number of student registrations and completed profiles.
- Percentage of students who request at least one recommendation.
- Recommendation-to-project-detail open rate.
- Number of projects saved per student.
- Usage and success rate of AI planning tools and the assistant.
- Student return rate after a recommendation or save action.

The current administrator dashboard provides basic student, project, and recommendation counts. Funnel and retention measures are proposed analytics for a future iteration.

## 10. Current exclusions and future considerations

The current release does not include password recovery, email verification, student project submissions, grading, team collaboration, file uploads, deadline/task tracking, LMS integration, or native mobile apps. Potential follow-up work includes using preferred domain in ranking, adding catalogue moderation and audit history, and giving students a way to delete their account and associated data.

## 11. Dependencies and risks

- MongoDB must be reachable for account, profile, catalogue, recommendation, and saved-project features.
- Google sign-in requires matching frontend and backend OAuth client configuration.
- AI planning requires a valid OpenAI API key; provider outages, latency, or generated inaccuracies can affect responses.
- Recommendation quality depends on accurate project metadata and complete student profiles.
- Project recommendations and AI output are starting points; students remain responsible for adapting ideas to their course requirements.
