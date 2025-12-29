import { useEffect, useState } from "react";
import Text from "@/components/Text";
import ProjectCard from "@/components/projects/ProjectCard";
import AddProjectForm from "@/components/projects/AddProjectForm";
import {
  fetchProjects,
  createProject,
  deleteProject,
  updateProject,
} from "@/hooks/services/projects";
import { useAuthUser } from "@/hooks/useAuthUser";
import { useUserRole } from "@/hooks/useUserRole";
import Button from "@/components/Button";
import SlideModal from "@/components/SlideModal";
import Head from "next/head";

const Projects = () => {
  const { user } = useAuthUser();
  const role = useUserRole();
  const [projects, setProjects] = useState<any[]>([]);
  const [openModal, setOpenModal] = useState(false);
  const [editingProject, setEditingProject] = useState<any>(null);

  const loadProjects = async () => {
    const data = await fetchProjects(!!user);
    setProjects(data);
  };

  useEffect(() => {
    loadProjects();
  }, [user]);

  return (
    <>
      <Head>
        <title>Projects | Shambhawi Kumari</title>
        <meta
          name="description"
          content="A collection of my professional and personal projects."
        />
      </Head>
      <main style={styles.container}>
        <div style={styles.header}>
          <div>
            <Text as="h2" size={30} weight={700}>
              Projects
            </Text>
            <Text size={14} color="textSecondary" style={{ marginTop: 6 }}>
              A collection of my selected works and experiments
            </Text>
          </div>

          {role === "admin" && (
            <Button onClick={() => setOpenModal(true)}>+ Add Project</Button>
          )}
        </div>

        <SlideModal
          open={openModal}
          onClose={() => {
            setOpenModal(false);
            setEditingProject(null);
          }}
          title={editingProject ? "Edit Project" : "Add New Project"}
        >
          <AddProjectForm
            initialData={editingProject}
            onClose={() => {
              setOpenModal(false);
              setEditingProject(null);
            }}
            onSubmit={async (data: any) => {
              if (editingProject) {
                await updateProject(editingProject.id, data);
              } else {
                await createProject(data);
              }
              loadProjects();
            }}
          />
        </SlideModal>

        <div style={styles.grid}>
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onEdit={() => {
                setEditingProject(project);
                setOpenModal(true);
              }}
              onDelete={async (id: string) => {
                await deleteProject(id);
                loadProjects();
              }}
            />
          ))}
        </div>
      </main>
    </>
  );
};

export default Projects;

const styles = {
  container: {
    padding: "40px 20px",
    maxWidth: 1200,
    margin: "0 auto",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginBottom: 50,
    gap: 20,
    flexWrap: "wrap" as const,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: 32,
  },
};
