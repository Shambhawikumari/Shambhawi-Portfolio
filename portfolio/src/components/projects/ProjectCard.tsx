import Text from "@/components/Text";
import Button from "@/components/Button";
import { auth } from "@/lib/firebase";
import { COLORS } from "@/theme/colors";
import GlassCard from "@/components/ui";

const ProjectCard = ({ project, onDelete, onEdit }: any) => {
  const user = auth.currentUser;
  const isOwner = user?.uid === project.ownerId;

  return (
    <GlassCard >
      <div style={styles.card}>
        <div style={styles.imageWrapper}>
          {project.thumbnail ? (
            <img
              src={project.thumbnail}
              alt={project.title}
              style={styles.image}
            />
          ) : (
            <div style={styles.imagePlaceholder}>📷</div>
          )}

          {project.isPrivate && (
            <span style={styles.lockBadge}>🔒 Private</span>
          )}
        </div>

        <div style={styles.content}>
          <Text size={14} weight={600}>
            {project.title}
          </Text>

          <Text size={12} color="textSecondary" style={{ lineHeight: "18px" }}>
            {project.description}
          </Text>

          {isOwner && (
            <div style={styles.actions}>
              <Button size="sm" onClick={onEdit}>
                Edit
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => onDelete(project.id)}
              >
                Delete
              </Button>
            </div>
          )}
        </div>
      </div>
    </GlassCard>
  );
};

export default ProjectCard;

const styles = {
  card: {
    background: "#fff",
    borderRadius: 20,
    overflow: "hidden" as const,
    display: "flex",
    flexDirection: "column" as const,
    height: 340,
    boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
  },

  imageWrapper: {
    position: "relative" as const,
    width: "100%",
    height: 160,
    background: "linear-gradient(135deg, #f6c1cc, #e8d9ff)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover" as const,
  },

  imagePlaceholder: {
    fontSize: 32,
    opacity: 0.5,
  },

  lockBadge: {
    position: "absolute" as const,
    top: 10,
    right: 10,
    fontSize: 11,
    padding: "4px 10px",
    borderRadius: 14,
    background: "rgba(255,255,255,0.85)",
    color: COLORS.primary,
    fontWeight: 600,
  },

  content: {
    padding: "14px 16px",
    display: "flex",
    flexDirection: "column" as const,
    justifyContent: "space-between",
    flex: 1,
  },

  actions: {
    display: "flex",
    gap: 8,
  },
};
