import Typography from "./Typography";

interface children{
    children:string
}

export const InputLabel = ({ children }:children) => (
  <div style={{ marginTop: "1rem", marginBottom: "0.5rem" }}>
    <Typography color="onPrimary" size="small" weigth="bold">
      {children}
    </Typography>
  </div>
);
