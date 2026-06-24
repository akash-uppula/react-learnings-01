import Card from "./Card";

const StudentCard = ({ name, course, age }) => {
  return (
    <Card>
      <h2>{name}</h2>
      <p>Course: {course}</p>
      <p>Age: {age}</p>
    </Card>
  );
};

export default StudentCard;
