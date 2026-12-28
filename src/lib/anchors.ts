const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const projectId = (title: string) => `project-${slug(title)}`;
export const roleId = (company: string, start: string) => `role-${slug(company)}-${start}`;
