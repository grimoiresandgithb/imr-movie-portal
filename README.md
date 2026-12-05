# IMR — Internet Movies Rental

**BE KIND, REWIND.**

## Project Overview

The IMR Movie Portal is a full-stack web application developed for the fictional Internet Movies Rental Company. The application allows authenticated users to browse a movie collection while providing administrators with the ability to add, edit and delete movie records.

The interface is inspired by 1980s neon video rental stores, featuring colourful VHS-style movie cards, illuminated typography and retro decorative elements.

## Developer

- **Name:** Alyssa DaCosta
- **Institution:** Southern Alberta Institute of Technology (SAIT)
- **Course:** Web Development 2
- **Assignment:** Full-Stack Web Applications
- **Date:** December 2026
- **Submission Type:** Individual

## Deployed Application

**Website:** [\[Insert Vercel URL\]](https://imr-movie-portal-gold.vercel.app/)

**GitHub Repository:** [\[Insert GitHub repository URL\]](https://github.com/grimoiresandgithb/imr-movie-portal)

## Technologies Used

- Next.js 16
- React
- TypeScript
- Tailwind CSS
- Custom CSS
- Supabase
- PostgreSQL
- Git and GitHub
- Vercel

## Application Features

- Email and password authentication
- Persistent authentication sessions
- Role-based user permissions
- Persistent movie database
- Responsive VHS-style movie cards
- Alphabetically sorted movie collection
- Movie creation, retrieval, editing and deletion
- Reusable movie entry form
- Input validation
- Deletion confirmation
- Success and error messages
- Database-level authorization
- Reusable global styling variables
- Responsive navigation and footer

## User Roles and Permissions

| Functionality | Visitor | Member | Administrator |
|---|---|---|---|
| Sign in | Yes | Yes | Yes |
| View movie collection | No | Yes | Yes |
| Add movies | No | No | Yes |
| Edit movies | No | No | Yes |
| Delete movies | No | No | Yes |
| Sign out | N/A | Yes | Yes |

Authentication is managed through Supabase Auth. User roles are stored in application metadata, and database permissions are enforced through PostgreSQL Row Level Security (RLS).

Administrator controls are conditionally displayed based on the authenticated user's role.

## Database Structure

The application uses a Supabase PostgreSQL database containing a movies table.

| Column | Data Type | Description |
|---|---|---|
| id | bigint | Automatically generated primary key |
| title | text | Movie title |
| actors | text[] | Array of actor names |
| release_year | integer | Movie release year |

The initial collection contains ten movies from the 1980s, complementing the application's retro visual identity.

## CRUD Operations

| Operation | Supabase Method | Application Feature |
|---|---|---|
| Create | insert() | Add to Shelf |
| Read | select() | Browse the Shelves |
| Update | update() | Edit Movie |
| Delete | delete() | Remove Movie |

Changes are saved directly to the database and reflected in the application without requiring a page refresh.

## Data Validation

Movie information is validated before being submitted to the database.

- Movie titles are required.
- Titles cannot contain only whitespace.
- At least one non-empty actor name must be provided.
- Actor names are trimmed and converted into an array.
- Release years must be whole numbers between 1888 and 2100.
- Required fields cannot be left empty.
- Database errors are displayed to the administrator.
- Submission buttons are disabled while records are being saved.

Database constraints provide an additional layer of validation.

## Security

The application implements the following security measures:

- Supabase email and password authentication
- Role-based authorization
- Row Level Security on the movies table
- Administrator-only database write policies
- Authenticated-only database read access
- Environment variables for Supabase configuration
- No secret keys or passwords stored in the repository

## Functional Testing

| ID | Test | Expected Result | Result |
|---|---|---|---|
| T01 | Administrator login | Administrator successfully signs in | Pass |
| T02 | Member login | Member successfully signs in | Pass |
| T03 | Invalid credentials | Authentication error is displayed | Pass |
| T04 | Session persistence | User remains authenticated after refreshing | Pass |
| T05 | Retrieve movies | Movie collection is loaded from Supabase | Pass |
| T06 | Add valid movie | Movie is saved and collection updates | Pass |
| T07 | Empty movie title | Entry is rejected | Pass |
| T08 | Whitespace-only title | Entry is rejected | Pass |
| T09 | Empty actor list | Entry is rejected | Pass |
| T10 | Invalid actor list | Entry is rejected | Pass |
| T11 | Invalid release year | Entry is rejected | Pass |
| T12 | Edit movie | Updated information is saved and displayed | Pass |
| T13 | Cancel editing | Existing movie information remains unchanged | Pass |
| T14 | Delete movie | Movie is removed from the database | Pass |
| T15 | Cancel deletion | Movie remains in the collection | Pass |
| T16 | Data persistence | Database changes remain after refreshing | Pass |
| T17 | Alphabetical sorting | Movies display in alphabetical order | Pass |
| T18 | Member permissions | Administrator controls are hidden | Pass |
| T19 | Sign out | User returns to the login screen | Pass |

## Database Security Testing

Database authorization was tested using simulated authenticated member claims within SQL transactions.

| ID | Test | Expected Result | Result |
|---|---|---|---|
| S01 | Unauthorized INSERT | Row Level Security rejects the operation | Pass |
| S02 | Unauthorized UPDATE | No records are modified | Pass |
| S03 | Unauthorized DELETE | No records are deleted | Pass |

Test transactions were rolled back to protect the existing movie collection.

## Build and Deployment Testing

| Test | Result |
|---|---|
| ESLint | Pass — zero errors and warnings |
| TypeScript compilation | Pass |
| Production build | Pass |
| Static page generation | Pass |
| Vercel deployment | Pass |
| Production application testing | Pass |

## Running the Application Locally

### 1. Clone the repository

Clone the GitHub repository and navigate to the project directory.

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root with the following variables:

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
```

A configured Supabase project and authorized user account are required.

### 4. Start the development server

```bash
npm run dev
```

Open http://localhost:3000 in a web browser.

### 5. Run code quality checks

```bash
npx eslint .
npm run build
```

## Visual Design

The application's visual identity is inspired by neon-lit video rental stores of the 1980s.

The design incorporates:

- Deep purple and near-black backgrounds
- Neon pink, cyan, purple, blue and yellow accents
- Illuminated typography
- Multicoloured VHS stripes
- CSS-generated cassette illustrations
- Alternating movie card colours
- Retro monospace labels
- Responsive layouts

The visual design is implemented entirely through Tailwind CSS and custom CSS, without external image assets or additional design libraries.

Reusable CSS variables establish a consistent theme throughout the application.

---

**IMR — Internet Movies Rental Company**

*Your neighbourhood video store, digitized.*

**BE KIND, REWIND.**
