import bpy
import math
import os


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_material(name, base_color, metallic=0.0, roughness=0.35, emission_strength=0.0):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    if bsdf:
        bsdf.inputs["Base Color"].default_value = (*base_color, 1.0)
        bsdf.inputs["Metallic"].default_value = metallic
        bsdf.inputs["Roughness"].default_value = roughness
        if "Emission Strength" in bsdf.inputs:
            bsdf.inputs["Emission Color"].default_value = (*base_color, 1.0)
            bsdf.inputs["Emission Strength"].default_value = emission_strength
    return mat


def create_scene():
    clear_scene()
    scene = bpy.context.scene
    scene.render.engine = 'CYCLES'
    scene.cycles.samples = 64
    scene.render.resolution_x = 960
    scene.render.resolution_y = 540
    scene.render.fps = 24
    scene.frame_start = 1
    scene.frame_end = 96

    bg_mat = make_material("MatteBlackBG", (0.025, 0.025, 0.032), roughness=0.95)
    ivory_mat = make_material("IvoryText", (0.96, 0.94, 0.90), metallic=0.1, roughness=0.3)
    crimson_mat = make_material("CrimsonAccent", (0.72, 0.11, 0.23), metallic=0.25, roughness=0.25)
    gold_mat = make_material("GoldTorus", (0.83, 0.69, 0.22), metallic=0.95, roughness=0.2)

    bpy.ops.mesh.primitive_plane_add(size=40, location=(0, 0, -2.5))
    bg_plane = bpy.context.active_object
    bg_plane.data.materials.append(bg_mat)

    def add_text(body, name, loc, mat):
        bpy.ops.object.text_add(location=loc)
        obj = bpy.context.active_object
        obj.name = name
        obj.data.body = body
        obj.data.align_x = 'CENTER'
        obj.data.extrude = 0.28
        obj.data.materials.append(mat)
        return obj

    add_text("ONE", "Text_ONE", (-1.3, 0, 0), ivory_mat)
    add_text("st", "Text_st", (1.6, 0, 0), crimson_mat)

    bpy.ops.mesh.primitive_torus_add(major_radius=3.4, minor_radius=0.11, location=(0, 0, 0))
    torus = bpy.context.active_object
    torus.name = "Gold_Torus"
    torus.data.materials.append(gold_mat)

    bpy.ops.mesh.primitive_cone_add(vertices=3, radius1=0.65, depth=0.35, location=(3.5, 1.4, 0.4))
    prism = bpy.context.active_object
    prism.name = "Play_Prism"
    prism.rotation_euler = (math.pi / 2, 0, -math.pi / 2)
    prism.data.materials.append(crimson_mat)

    for i in range(45):
        angle = (i / 45.0) * math.tau
        radius = 2.2 + (i % 7) * 0.65
        z = ((i % 9) - 4) * 0.42
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.055, location=(math.cos(angle) * radius, math.sin(angle) * radius, z))
        p = bpy.context.active_object
        p.name = f"Gold_Dust_{i:02d}"
        p.data.materials.append(gold_mat)

    def add_light(name, energy, color, loc):
        bpy.ops.object.light_add(type='AREA', location=loc)
        light = bpy.context.active_object
        light.name = name
        light.data.energy = energy
        light.data.color = color

    add_light("Ivory_Key", 900, (0.98, 0.95, 0.88), (-5, -5, 6))
    add_light("Crimson_Rim", 650, (0.95, 0.16, 0.30), (6, -3, 3))
    add_light("Gold_Edge", 500, (1.0, 0.82, 0.35), (0, 5, 4))

    bpy.ops.object.camera_add(location=(0, 0, 11.0))
    cam = bpy.context.active_object
    cam.name = "Main_Camera"
    cam.data.lens = 38
    scene.camera = cam

    for frame in (1, 96):
        t = (frame - 1) / 95.0
        cam.location.z = 11.0 - 0.5 * t
        cam.keyframe_insert(data_path="location", frame=frame)
        torus.rotation_euler.z = t * math.tau * 0.5
        torus.keyframe_insert(data_path="rotation_euler", frame=frame)

    os.makedirs("public/downloads", exist_ok=True)
    blend_path = "ONEst-cinematic.blend"
    bpy.ops.wm.save_as_mainfile(filepath=blend_path)
    bpy.ops.wm.save_as_mainfile(filepath="public/downloads/ONEst-cinematic.blend")

    scene.render.filepath = "public/assets/blender-preview.png"
    bpy.ops.render.render(write_still=True)


if __name__ == "__main__":
    create_scene()
