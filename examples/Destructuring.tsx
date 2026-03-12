import type { PropsWithChildren } from "react"
import React from "react";

// https://www.w3schools.com/js/js_destructuring.asp
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring
type DestructurizationProps = PropsWithChildren & {
  id: string;
  name: string;
  organization: {
    id: string;
    name: string;
  };
  roles: Array<string> // string[]
}

export const Destructuring: React.FC<DestructurizationProps> = (props) => {
  // const id = props.id;
  // const name = props.name;
  // const orgId = props.organization.id;
  // const orgName = props.organization.name;
  const { id, name, organization: { id: orgId, name: orgName } } = props;

  const { id: orgId2, name: orgName2 } = props.organization

  // props.roles[0], props.roles[1]
  const [role1, role2] = props.roles;

  return null;
}

// function Destructuring(props) {}
// function Destructuring({ id, name }) {}
export const Destructuring2: React.FC<DestructurizationProps> = (
  {
    organization: {
      id: orgId,
      name: orgName
    }
  }
) => {
  console.log(orgId, orgName)

  return null;
}