import { Button, ModalFooter, ModalFooterActions } from "@insert-ui/react";

export default function Footer() {
  return (
    <ModalFooter>
      <ModalFooterActions justify="start">
        <Button variant="secondary">Back</Button>
      </ModalFooterActions>
      <ModalFooterActions>
        <Button variant="secondary">Cancel</Button>
        <Button variant="primary">Save</Button>
      </ModalFooterActions>
    </ModalFooter>
  );
}
