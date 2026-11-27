// Dependency-free assertions for the optional school verification modules.
export function assertSchoolCheck(condition: boolean, message: string): void {
  if (!condition) throw new Error(`School check failed: ${message}`);
}
export async function assertSchoolFailure(action: () => unknown, fragment?: string): Promise<void> {
  await Promise.resolve().then(action).then(
    () => { throw new Error("School check failed: expected the operation to be rejected."); },
    (failure: unknown) => {
      assertSchoolCheck(failure instanceof Error, "The operation must produce an Error.");
      if (fragment) assertSchoolCheck(failure instanceof Error && failure.message.includes(fragment), `Expected error containing: ${fragment}`);
    },
  );
}
