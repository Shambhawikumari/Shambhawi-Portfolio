import { useEffect, useState } from "react";
import Button from "@/components/Button";
import Text from "@/components/Text";
import { uploadThumbnail } from "@/hooks/services/uploadThumbnail";

const AddProjectForm = ({ onSubmit, initialData, onClose }: any) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [isPrivate, setIsPrivate] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!initialData) return;

    setTitle(initialData.title || "");
    setDescription(initialData.description || "");
    setIsPrivate(initialData.isPrivate || false);
    setPreview(initialData.thumbnail || null);
  }, [initialData]);

  const handleSubmit = async () => {
    if (!title.trim()) {
      setError("Project title is required");
      return;
    }

    if (!description.trim()) {
      setError("Project description is required");
      return;
    }

    setLoading(true);
    setError("");

    try {
      let thumbnail = initialData?.thumbnail || "";

      if (file) {
        thumbnail = await uploadThumbnail(file);
      }

      await onSubmit({
        title,
        description,
        isPrivate,
        thumbnail,
      });

      onClose?.();
    } catch {
      setError("Failed to save project");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      {error && (
        <Text size={13} color="primary">
          {error}
        </Text>
      )}

      <div>
        <Text size={13} weight={600}>
          Project Title
        </Text>
        <input
          style={styles.input}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div>
        <Text size={13} weight={600}>
          Description
        </Text>
        <textarea
          style={styles.textarea}
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div>
        <Text size={13} weight={600}>
          Thumbnail
        </Text>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (!f) return;
            setFile(f);
            setPreview(URL.createObjectURL(f));
          }}
        />

        {preview && <img src={preview} style={styles.preview} />}
      </div>

      <label style={styles.checkbox}>
        <input
          type="checkbox"
          checked={isPrivate}
          onChange={(e) => setIsPrivate(e.target.checked)}
        />
        Private Project
      </label>

      <Button onClick={handleSubmit} disabled={loading} fullWidth>
        {loading ? "Saving..." : initialData ? "Update Project" : "Add Project"}
      </Button>
    </div>
  );
};

export default AddProjectForm;

const styles = {
  input: {
    width: "100%",
    padding: "10px 12px",
    borderRadius: 10,
    border: "1px solid #ddd",
    marginTop: 6,
  },
  textarea: {
    width: "100%",
    padding: "10px 12px",
    borderRadius: 10,
    border: "1px solid #ddd",
    marginTop: 6,
    resize: "none" as const,
  },
  preview: {
    marginTop: 10,
    width: "100%",
    height: 140,
    objectFit: "cover" as const,
    borderRadius: 12,
  },
  checkbox: {
    display: "flex",
    gap: 8,
    alignItems: "center",
  },
};
